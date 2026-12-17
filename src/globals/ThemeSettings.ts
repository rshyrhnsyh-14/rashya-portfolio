import type { GlobalConfig } from 'payload'

/** Kontrol efek visual. Semua menghormati prefers-reduced-motion. */
export const ThemeSettings: GlobalConfig = {
  slug: 'theme-settings',
  admin: {
    group: 'Configuration',
    description: 'Sakelar efek visual website. Warna brand tetap konsisten (Obsidian × Oxidized Jade).',
  },
  fields: [
    {
      name: 'enableVanta',
      type: 'checkbox',
      label: 'Vanta.js NET Background (Hero)',
      defaultValue: true,
      admin: { description: 'Jaringan partikel di belakang hero. Nonaktifkan untuk performa maksimal.' },
    },
    {
      name: 'enableLoadingScreen',
      type: 'checkbox',
      label: 'Loading Screen',
      defaultValue: true,
      admin: { description: 'Layar loading monogram R saat website pertama dibuka.' },
    },
    {
      name: 'enableAnimations',
      type: 'checkbox',
      label: 'Scroll Animations',
      defaultValue: true,
      admin: { description: 'Reveal, fade, dan stagger animation saat scroll.' },
    },
  ],
}
