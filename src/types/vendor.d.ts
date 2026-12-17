/**
 * Deklarasi tipe untuk paket tanpa definisi TypeScript resmi.
 * Vanta.js dikirim sebagai script UMD dan tidak membawa tipe bawaan.
 */
declare module 'vanta/dist/vanta.net.min.js' {
  const VantaNetModule: unknown
  export default VantaNetModule
}
