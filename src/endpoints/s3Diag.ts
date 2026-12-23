/**
 * DIAGNOSTIK S3 SEMENTARA — /api/s3-diag (GET, wajib login admin)
 *
 * Latar: upload Media di production terus gagal 403 SignatureDoesNotMatch
 * padahal fix checksum (commit 82a68aa) sudah live dan kredensial sudah
 * diganti. Endpoint ini menjalankan tes langsung ke Supabase Storage dengan
 * OPSI CLIENT YANG PERSIS SAMA dengan plugin storage, untuk membedakan
 * penyebab: kredensial salah, region salah, bucket salah, atau nama file
 * dengan karakter khusus (spasi, ®).
 *
 * Tes yang dijalankan:
 *   1. HeadBucket        → bukti kredensial + region + endpoint valid
 *   2. PutObject ASCII   → bukti izin menulis (nama file polos)
 *   3. PutObject unicode → bukti apakah nama file dengan karakter khusus
 *                           (spasi, ®) yang membuat upload gagal
 *   4. DeleteObject      → membersihkan file tes dari bucket
 *
 * KEAMANAN: tidak ada nilai rahasia yang dikembalikan. Yang dilaporkan hanya
 * panjang string, flag whitespace/quote di awal/akhir, 4 karakter terakhir,
 * dan kode error AWS. Endpoint harus dihapus setelah masalah selesai.
 */
import {
  DeleteObjectCommand,
  HeadBucketCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3'
import type { Endpoint, PayloadRequest } from 'payload'

type StepResult = {
  ok: boolean
  code?: string
  httpStatus?: number
  message?: string
  detail?: string[]
}

const MAX_MESSAGE_LENGTH = 300

function stepFromError(error: unknown): StepResult {
  const err = error as {
    $metadata?: { httpStatusCode?: number }
    Code?: string
    message?: string
    name?: string
  }
  return {
    ok: false,
    code: err?.name ?? err?.Code ?? 'UNKNOWN',
    httpStatus: err?.$metadata?.httpStatusCode,
    message:
      typeof err?.message === 'string'
        ? err.message.slice(0, MAX_MESSAGE_LENGTH)
        : undefined,
  }
}

function last4(value: string): string {
  return value.length >= 4 ? value.slice(-4) : '(terlalu pendek)'
}

export const s3DiagEndpoint: Endpoint = {
  path: '/s3-diag',
  method: 'get',
  handler: async ({ req }: { req: PayloadRequest }) => {
    if (!req.user) {
      return Response.json(
        {
          error: 'unauthorized',
          hint: 'Login dulu di /admin, lalu buka halaman ini lagi di tab yang sama.',
        },
        { status: 401 },
      )
    }

    const endpointRaw = process.env.S3_ENDPOINT ?? ''
    const region = process.env.S3_REGION ?? ''
    const bucket = process.env.S3_BUCKET ?? ''
    const accessKeyId = process.env.S3_ACCESS_KEY_ID ?? ''
    const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY ?? ''

    const missing = (
      [
        ['S3_ENDPOINT', endpointRaw],
        ['S3_REGION', region],
        ['S3_BUCKET', bucket],
        ['S3_ACCESS_KEY_ID', accessKeyId],
        ['S3_SECRET_ACCESS_KEY', secretAccessKey],
      ] as Array<[string, string]>
    )
      .filter(([, value]) => !value)
      .map(([name]) => name)

    let endpointHost = '(URL tidak bisa di-parse)'
    let endpointPathOk = false
    try {
      const parsed = new URL(endpointRaw)
      endpointHost = parsed.host
      endpointPathOk = parsed.pathname.replace(/\/+$/, '').endsWith('/storage/v1/s3')
    } catch {
      // biarkan nilai default
    }

    const envInfo = {
      endpointHost,
      endpointPathOk,
      region: region || '(kosong)',
      regionExpected: 'ap-southeast-1 (project Supabase region Singapore)',
      bucket: bucket || '(kosong)',
      accessKeyLast4: last4(accessKeyId),
      accessKeyHasEdgeWhitespace: accessKeyId !== accessKeyId.trim(),
      secretLength: secretAccessKey.length,
      secretLast4: last4(secretAccessKey),
      secretHasEdgeWhitespace: secretAccessKey !== secretAccessKey.trim(),
      secretHasQuotes: /^["']|["']$/.test(secretAccessKey),
      secretLooksLikeJwt: secretAccessKey.startsWith('eyJ'),
      missingEnvVars: missing,
    }

    if (missing.length > 0) {
      return Response.json({
        verdict:
          'ENV BELUM LENGKAP. Isi variabel berikut di Vercel lalu Redeploy, lalu buka halaman ini lagi.',
        envInfo,
        steps: {},
      })
    }

    const client = new S3Client({
      credentials: { accessKeyId, secretAccessKey },
      endpoint: endpointRaw,
      forcePathStyle: true,
      region: region || 'auto',
      requestChecksumCalculation: 'WHEN_REQUIRED',
      responseChecksumValidation: 'WHEN_REQUIRED',
    })

    const timestamp = Date.now()
    const asciiKey = `diag/rashya-diag-${timestamp}.txt`
    const unicodeKey = `diag/tes spasi ® unicode-${timestamp}.png`

    const steps: Record<string, StepResult> = {}

    try {
      await client.send(new HeadBucketCommand({ Bucket: bucket }))
      steps.headBucket = { ok: true }
    } catch (error) {
      steps.headBucket = stepFromError(error)
    }

    if (steps.headBucket?.ok) {
      try {
        await client.send(
          new PutObjectCommand({
            Body: 'diagnostik rashya',
            Bucket: bucket,
            ContentType: 'text/plain',
            Key: asciiKey,
          }),
        )
        steps.putAscii = { ok: true }
      } catch (error) {
        steps.putAscii = stepFromError(error)
      }

      try {
        await client.send(
          new PutObjectCommand({
            Body: 'x',
            Bucket: bucket,
            ContentType: 'image/png',
            Key: unicodeKey,
          }),
        )
        steps.putUnicode = { ok: true }
      } catch (error) {
        steps.putUnicode = stepFromError(error)
      }

      const keysToDelete = [
        ...(steps.putAscii?.ok ? [asciiKey] : []),
        ...(steps.putUnicode?.ok ? [unicodeKey] : []),
      ]
      const deleteDetails: string[] = []
      for (const key of keysToDelete) {
        try {
          await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }))
          deleteDetails.push(`ok: ${key}`)
        } catch (error) {
          deleteDetails.push(`gagal: ${key} (${stepFromError(error).code ?? '?'})`)
        }
      }
      steps.cleanup = { ok: true, detail: deleteDetails }
    }

    const hb = steps.headBucket
    const pa = steps.putAscii
    const pu = steps.putUnicode

    const hints: string[] = []
    let verdict: string

    if (!hb?.ok) {
      if (hb?.code === 'SignatureDoesNotMatch') {
        verdict =
          'KREDENSIAL TIDAK COCOK — Supabase menolak tanda tangan request. Ini BUKAN soal kode website; nilai S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY di Vercel tidak identik dengan Supabase, atau S3_REGION salah.'
        hints.push(
          'Buka Supabase → Storage → Settings → S3 connection credentials, lalu COPY ULANG Access Key ID dan Secret Access Key dengan tombol copy (jangan seleksi manual).',
          'Pastikan keduanya berasal dari baris/pasangan yang SAMA.',
          `Nilai S3_REGION harus persis: ${envInfo.regionExpected}. Nilai sekarang: ${envInfo.region}.`,
          'Di Vercel: hapus isi variabel sampai benar-benar kosong, paste ulang TANPA spasi/enter sebelum-sesudah, Save.',
          'WAJIB Redeploy setelah mengubah variabel, lalu buka /api/s3-diag lagi.',
        )
      } else if (hb?.code === 'InvalidAccessKeyId') {
        verdict = 'ACCESS KEY ID tidak dikenal Supabase.'
        hints.push(
          'Copy ulang Access Key ID dari Supabase (tombol copy), simpan di Vercel, Redeploy, tes lagi.',
        )
      } else if (hb?.code === 'NoSuchBucket') {
        verdict = `Bucket "${bucket}" tidak ditemukan di Supabase.`
        hints.push(
          'Buat bucket "rashya-media" di Supabase → Storage (nama tanpa spasi/titik), lalu tes lagi.',
        )
      } else {
        verdict = `HeadBucket gagal: ${hb?.code ?? '?'}.`
        hints.push('Kirim hasil JSON ini ke asisten untuk dianalisis.')
      }
    } else if (!pa?.ok) {
      verdict = `Bucket terbaca tapi gagal MENULIS: ${pa?.code ?? '?'}.`
      hints.push(
        'Kemungkinan kebijakan/bucket menolak tulisan. Kirim hasil JSON ini ke asisten.',
      )
    } else if (!pu?.ok) {
      verdict =
        'KREDENSIAL BENAR dan menulis file polos SUKSES — masalahnya di NAMA FILE dengan karakter khusus (spasi, ®).'
      hints.push(
        'Solusi cepat: upload dulu file dengan nama polos (contoh: foto-profil.png). Fix otomatis (pembersih nama file) akan dipasang setelah diagnosis ini.',
      )
    } else {
      verdict =
        'SEMUA TES LOLOS — S3 sepenuhnya sehat. Sekarang coba upload ulang file aslinya di Media.'
      hints.push(
        'Kalau upload asli tetap gagal padahal tes ini lolos: kemungkinan ukuran file melebihi batas per-request platform Vercel (±4,5 MB). Coba dulu file yang lebih kecil dari 4 MB.',
      )
    }

    return Response.json({
      verdict,
      hints,
      envInfo,
      steps,
      testedAt: new Date().toISOString(),
    })
  },
}
