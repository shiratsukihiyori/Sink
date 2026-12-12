export default defineAppConfig({
  title: 'Sink',
  email: '',
  github: 'https://github.com/ccbikai/sink',
  twitter: '',
  telegram: '',
  mastodon: '',
  blog: '',
  description: 'A quiet link studio on Cloudflare — short links with edge analytics, AI slugs, expiry and QR codes.',
  image: '/banner.png',
  previewTTL: 300, // 5 minutes
  slugRegex: /^[a-z0-9]+(?:-[a-z0-9]+)*$/i,
  reserveSlug: [
    'dashboard',
  ],
})
