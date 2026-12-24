export default function handler(req, res) {
  const baseUrl = 'https://thenexoratools.com';
  const today = new Date().toISOString().split('T')[0];

  const pages = [
    { loc: `${baseUrl}/`, priority: '1.0', changefreq: 'daily' },
    { loc: `${baseUrl}/age-calculator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/age-calculator/hinglish`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/ai-text-humanizer`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/background-remover`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/bmi-calculator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/character-counter`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/coin-flip-dice`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/compress-image`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/countdown-timer`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/cps-test`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/date-difference-calculator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/discount-calculator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/handwriting-to-text`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/image-dpi-changer`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/image-dpi-changer/hinglish`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/image-dpi-changer-300-dpi`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/image-dpi-changer-in-hindi`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/image-dpi-changer-600-dpi`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/72-dpi-to-300-dpi-converter`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/dpi-changer-for-passport-photo`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/jpg-dpi-changer`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/png-dpi-changer`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/dpi-changer-for-visa-photo`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/image-dpi-checker`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/image-to-text`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/internet-speed-test`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/invoice-generator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/jpg-to-pdf`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/loan-emi-calculator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/love-calculator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/passport-size-photo-maker`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/password-generator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-merge-split`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-jpg`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-word`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-word-in-hindi`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-text-converter`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/scanned-pdf-to-word`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-docx-converter`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-word-without-watermark`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-word-for-resume`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-word-without-signup`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/jpg-to-word-converter`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/pdf-to-word-converter-for-mobile`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/percentage-calculator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/qr-code-generator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/random-team-generator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/reaction-time-test`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/resume-builder`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/salary-counter`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/spin-wheel`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/text-to-speech`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/tip-calculator`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/unit-converter`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/video-compressor`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/word-counter`, priority: '0.8', changefreq: 'weekly' },
    { loc: `${baseUrl}/word-to-pdf`, priority: '0.8', changefreq: 'weekly' },

    // Passport Photo - 10 New
    { loc: `${baseUrl}/ssc-ke-liye-photo-20kb-kaise-banaye`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/railway-form-ke-liye-photo-kaise-banaye`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/passport-size-photo-kaise-banaye-mobile-se`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/upsc-ke-liye-photo-50kb-kaise-banaye`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/photo-ko-passport-size-me-kaise-kare-bina-app`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/usa-passport-photo-2x2-maker`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/uk-passport-photo-35x45-maker`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/canada-visa-photo-maker`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/australia-visa-photo-maker`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/schengen-visa-photo-maker`, priority: '0.9', changefreq: 'weekly' },

    // Compress Image - 10 New
    { loc: `${baseUrl}/photo-ko-20kb-kaise-kare`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/photo-ko-50kb-kaise-kare`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/photo-ko-100kb-kaise-kare`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/signature-ko-20kb-kaise-kare`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/photo-ka-size-kam-kaise-kare-mobile-se`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/compress-image-to-20kb-online`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/compress-image-to-50kb-online`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/compress-image-to-100kb-online`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/compress-image-to-200kb-online`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/compress-jpg-to-20kb`, priority: '0.9', changefreq: 'weekly' },

    // Invoice Generator - 10 New
    { loc: `${baseUrl}/gst-bill-kaise-banaye-online`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/invoice-kaise-banaye-mobile-se`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/dukaan-ka-bill-kaise-banaye`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/freelancer-invoice-kaise-banaye`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/bina-tally-bill-kaise-banaye`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/free-invoice-generator-online`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/invoice-maker-online-free`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/create-invoice-pdf-online`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/freelancer-invoice-generator`, priority: '0.9', changefreq: 'weekly' },
    { loc: `${baseUrl}/small-business-invoice-generator`, priority: '0.9', changefreq: 'weekly' },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url>
    <loc>${p.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.setHeader('Cache-Control', 's-maxage=86400, stale-while-revalidate');
  res.status(200).send(xml);
}
