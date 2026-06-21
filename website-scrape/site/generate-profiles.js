const fs = require('fs');
const path = require('path');

const NAV_LINKS = `
      <a href="/">Home</a>
      <a href="/about">About</a>
      <div class="nav-item">
        <a href="/team">Our Team</a>
        <div class="dropdown">
          <a href="/team/nikos-margaropoulos">Nikos Margaropoulos</a>
          <a href="/team/stelios-mavridis">Stelios A. Mavridis</a>
          <a href="/team/dr-effimia-panagiotidou">Dr. Effimia Panagiotidou</a>
          <a href="/team/dr-magda-tsilingeridou">Dr. Magda Tsilingeridou</a>
          <a href="/team/christos-koukaroudis">Christos Koukaroudis</a>
          <a href="/team/theodoros-ioannidis">Theodoros G. Ioannidis</a>
          <a href="/team/eri-vanioti">Eri Vanioti</a>
          <a href="/team/maria-moragianni">Maria Moragianni</a>
          <a href="/team/maria-tsiligiri">Maria Tsiligiri</a>
          <a href="/team/sofia-nikolaidou">Sofia Nikolaidou</a>
          <a href="/team/nantia-mihou">Nantia Mihou</a>
        </div>
      </div>
      <a href="/#contact">Contact</a>`;

const MOBILE_NAV = `
  <a href="/">Home</a><a href="/about">About</a>
  <div class="section-label">Our Team</div>
  <a href="/team/nikos-margaropoulos">Nikos Margaropoulos</a>
  <a href="/team/stelios-mavridis">Stelios A. Mavridis</a>
  <a href="/team/dr-effimia-panagiotidou">Dr. Effimia Panagiotidou</a>
  <a href="/team/dr-magda-tsilingeridou">Dr. Magda Tsilingeridou</a>
  <a href="/team/christos-koukaroudis">Christos Koukaroudis</a>
  <a href="/team/theodoros-ioannidis">Theodoros G. Ioannidis</a>
  <a href="/team/eri-vanioti">Eri Vanioti</a>
  <a href="/team/maria-moragianni">Maria Moragianni</a>
  <a href="/team/maria-tsiligiri">Maria Tsiligiri</a>
  <a href="/team/sofia-nikolaidou">Sofia Nikolaidou</a>
  <a href="/team/nantia-mihou">Nantia Mihou</a>
  <a href="/#contact">Contact</a>`;

const FOOTER = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <span class="logo-text">Margaropoulos<small>Scientia Legis</small></span>
        <p>Full-service law firm with offices in Thessaloniki and Athens. Providing expert legal services since 1994.</p>
      </div>
      <div class="footer-col">
        <h4>Navigation</h4>
        <a href="/">Home</a><a href="/about">About</a>
        <a href="/#team">Our Team</a><a href="/#contact">Contact</a>
      </div>
      <div class="footer-col">
        <h4>Our Team</h4>
        <a href="/team/nikos-margaropoulos">Nikos Margaropoulos</a>
        <a href="/team/dr-effimia-panagiotidou">Dr. Effimia Panagiotidou</a>
        <a href="/team/stelios-mavridis">Stelios A. Mavridis</a>
        <a href="/#team">View all →</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 Margaropoulos &amp; Associates – Scientia Legis. All rights reserved.</span>
      <span>Thessaloniki &amp; Athens, Greece</span>
    </div>
  </div>
</footer>`;

function page(slug, title, metaDesc, pageHeaderSub, photo, bioHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} | Margaropoulos</title>
  <meta name="description" content="${metaDesc}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Roboto:ital,wght@0,300;0,400;0,500;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
<header class="site-header">
  <div class="header-inner">
    <a href="/" class="logo">
      <img src="https://static.wixstatic.com/media/c0a6a9_ef9e843f088846c99e395ae3e3949413~mv2.png/v1/crop/x_0,y_89,w_1063,h_368/fill/w_214,h_74,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_ef9e843f088846c99e395ae3e3949413~mv2.png" alt="Scientia Legis logo">
      <span class="logo-text">Margaropoulos<small>Scientia Legis</small></span>
    </a>
    <nav class="nav">${NAV_LINKS}</nav>
    <button class="hamburger" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>
<nav class="mobile-nav">${MOBILE_NAV}</nav>

<div class="page-header">
  <div class="container">
    <h1>${title}</h1>
    <p>${pageHeaderSub}</p>
  </div>
</div>

<main class="profile-page">
  <div class="container">
    <a href="/#team" class="back-link">← Back to Our Team</a>
    <div class="profile-grid">
      <div>
        <img class="profile-photo" src="${photo}" alt="${title}">
      </div>
      <div class="profile-bio">
        ${bioHtml}
      </div>
    </div>
  </div>
</main>

${FOOTER}
<script src="/js/main.js"></script>
</body>
</html>`;
}

const profiles = [
  {
    slug: 'nikos-margaropoulos',
    title: 'Nikos Margaropoulos',
    metaDesc: 'Founding Partner of Margaropoulos & Associates, Scientia Legis. Lawyer since 1994, Honorary Consul of the Philippines in Thessaloniki.',
    sub: 'Founding Partner',
    photo: 'https://static.wixstatic.com/media/c0a6a9_b1413130a95d4caca80483665a148b5a~mv2.png/v1/fill/w_415,h_472,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_b1413130a95d4caca80483665a148b5a~mv2.png',
    bio: `<h1 class="profile-name">Nikos Margaropoulos</h1>
        <p class="profile-role">Founding Partner – Margaropoulos &amp; Associates, Scientia Legis<br>Offices in Thessaloniki and Athens</p>
        <p>Nikos Margaropoulos is the founding partner of Margaropoulos &amp; Associates, operating under the brand <em>Scientia Legis</em>, with offices in Thessaloniki and Athens. He has been practising law since 1994.</p>
        <p>He has served as the <strong>Honorary Consul of the Philippines in Thessaloniki</strong> since 1995.</p>
        <p>He served as <strong>Governor of the 2475 (Greece) Rotary International District</strong> (2024–2025).</p>
        <p>Awarded the title of <strong>Cavaliere (Knight) by the President of the Italian Republic</strong> in 2009.</p>
        <p><strong>Languages:</strong> Greek (native), English, Italian, French</p>`,
  },
  {
    slug: 'stelios-mavridis',
    title: 'Stelios A. Mavridis',
    metaDesc: 'Attorney at the Supreme Court of Greece and Legal Advisor. Expert in Civil, Commercial, GDPR, and Labor Law.',
    sub: 'Attorney at the Supreme Court of Greece &amp; Legal Advisor',
    photo: 'https://static.wixstatic.com/media/c0a6a9_022047a7c5e141c9a90f61bbfa86d819~mv2.jpg/v1/fill/w_415,h_472,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_022047a7c5e141c9a90f61bbfa86d819~mv2.jpg',
    bio: `<h1 class="profile-name">Stelios A. Mavridis</h1>
        <p class="profile-role">Attorney at the Supreme Court of Greece &amp; Legal Advisor</p>
        <p>Stelios A. Mavridis is an Attorney at the Supreme Court of Greece and a Legal Advisor with extensive expertise in civil, commercial, and technology law.</p>
        <ul>
          <li>Master's Degree M.Sc. – University of Macedonia, Department of Applied Informatics, Interdisciplinary Postgraduate Program "Law and Informatics"</li>
          <li>Master's Degree LL.M. – Aristotle University of Thessaloniki, Law Faculty, Penal Law</li>
          <li>Graduate of the Law Faculty of the Aristotle University of Thessaloniki (1992)</li>
        </ul>
        <p>He mainly deals with Civil-Compulsory and Commercial Law, Insolvency Law, Personal Data and Privacy Law, Compliances and General Regulation 679/2016 EU (GDPR), Labour Law, employment issues, and real estate matters.</p>
        <p>He has been certified by <strong>TÜV AUSTRIA HELLAS</strong> as a Data Protection Officer (cert. DPO Executive, cert. no. 1029201800020).</p>
        <p>He participates in GDPR compliance programs of public organisations (municipalities of the Thessaloniki urban complex) and private companies, serving as DPO at various entities including hotels, resorts, football teams, port organisations, and security companies.</p>
        <p><strong>Languages:</strong> Greek (native), English, French</p>`,
  },
  {
    slug: 'dr-effimia-panagiotidou',
    title: 'Dr. Effimia Panagiotidou',
    metaDesc: 'Attorney at the Supreme Court of Greece, PhD in Competition Law, specialist in Intellectual Property, Patents, and Technology Law.',
    sub: 'Attorney at the Supreme Court of Greece &amp; Legal Advisor',
    photo: 'https://static.wixstatic.com/media/c0a6a9_5e372b512bb140ab8847a543bad16884~mv2.jpg/v1/fill/w_415,h_588,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_5e372b512bb140ab8847a543bad16884~mv2.jpg',
    bio: `<h1 class="profile-name">Dr. Effimia Panagiotidou</h1>
        <p class="profile-role">Attorney at the Supreme Court of Greece &amp; Legal Advisor<br>Member of the Thessaloniki Bar Association since 1990</p>
        <p>Dr. Effimia Panagiotidou is one of the firm's most distinguished legal experts, with a career spanning over three decades and deep specialisation in Intellectual Property and Technology Law.</p>
        <ul>
          <li>Post-Doctoral Research (2002) – Aristotle University of Thessaloniki (Software Patents)</li>
          <li>PhD – Aristotle University of Thessaloniki (2000), Competition Law</li>
          <li>Certified Patent Attorney – Greek Academy of Industrial Property (EABI)</li>
          <li>Member – International Federation of Intellectual Property Attorneys (FICPI)</li>
          <li>Member of the Thessaloniki Bar Association since 1990; Supreme Court Lawyer</li>
        </ul>
        <p>Her areas of expertise include Intellectual Property, Patents, Copyright, Software Law, Technology Transfer, Competition Law, and IP Litigation. She has co-authored works on Innovation Technologies Development and Licensing Management, and has an extensive list of academic publications.</p>
        <p><strong>Languages:</strong> Greek (native), English, French</p>`,
  },
  {
    slug: 'dr-magda-tsilingeridou',
    title: 'Dr. Magda Tsilingeridou',
    metaDesc: 'Legal Advisor at Margaropoulos & Associates, Scientia Legis.',
    sub: 'Legal Advisor',
    photo: 'https://static.wixstatic.com/media/c0a6a9_132b476682aa44968b7d0685ec721999~mv2.jpg/v1/fill/w_415,h_472,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_132b476682aa44968b7d0685ec721999~mv2.jpg',
    bio: `<h1 class="profile-name">Dr. Magda Tsilingeridou</h1>
        <p class="profile-role">Legal Advisor – Margaropoulos &amp; Associates, Scientia Legis</p>
        <p>Dr. Magda Tsilingeridou is a legal advisor at Margaropoulos &amp; Associates, bringing doctoral-level expertise to the firm's advisory work. She is a valued member of the team contributing to the firm's academic rigour and client service quality.</p>`,
  },
  {
    slug: 'christos-koukaroudis',
    title: 'Christos Koukaroudis',
    metaDesc: 'Attorney at Margaropoulos & Associates, Scientia Legis.',
    sub: 'Attorney',
    photo: 'https://static.wixstatic.com/media/c0a6a9_b678de82a522423c939835fca257831c~mv2.jpg/v1/fill/w_415,h_623,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_b678de82a522423c939835fca257831c~mv2.jpg',
    bio: `<h1 class="profile-name">Christos Koukaroudis</h1>
        <p class="profile-role">Attorney – Margaropoulos &amp; Associates, Scientia Legis</p>
        <p>Christos Koukaroudis is an attorney at Margaropoulos &amp; Associates, contributing to the firm's broad legal practice. He serves clients across a range of civil and commercial matters, working closely with the firm's senior partners to deliver comprehensive legal solutions.</p>`,
  },
  {
    slug: 'theodoros-ioannidis',
    title: 'Theodoros G. Ioannidis',
    metaDesc: 'Attorney at Margaropoulos & Associates, specialist in criminal law and economic criminal law.',
    sub: 'Attorney',
    photo: 'https://static.wixstatic.com/media/c0a6a9_3a791246c0af4c458bd2743b148a4226~mv2.jpg/v1/fill/w_415,h_570,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_3a791246c0af4c458bd2743b148a4226~mv2.jpg',
    bio: `<h1 class="profile-name">Theodoros G. Ioannidis</h1>
        <p class="profile-role">Attorney – Margaropoulos &amp; Associates, Scientia Legis</p>
        <ul>
          <li>Master's Degree (MSc) in Economics and Business Law – International Hellenic University (I.H.U., 2022)</li>
          <li>Graduate of the Law Department – Aristotle University of Thessaloniki (A.U.TH., 1998)</li>
        </ul>
        <p>Theodoros G. Ioannidis has extensive expertise and professional experience in criminal law matters, with a particular focus on drug-related cases and economic criminal law proceedings. He brings analytical depth and courtroom experience to the firm's criminal defence practice.</p>`,
  },
  {
    slug: 'eri-vanioti',
    title: 'Eri Vanioti',
    metaDesc: 'Attorney at Margaropoulos & Associates, specialist in Private International Law.',
    sub: 'Attorney',
    photo: 'https://static.wixstatic.com/media/c0a6a9_bd13b5286c7e49daaa678a4b2e3a2fa2~mv2.jpg/v1/crop/x_74,y_283,w_2456,h_3047/fill/w_399,h_493,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_bd13b5286c7e49daaa678a4b2e3a2fa2~mv2.jpg',
    bio: `<h1 class="profile-name">Eri Vanioti</h1>
        <p class="profile-role">Attorney – Margaropoulos &amp; Associates, Scientia Legis</p>
        <ul>
          <li>Master's Degree – Department of Law, National and Kapodistrian University of Athens (N.K.U.A.) – Private International &amp; Comparative Law (2006)</li>
          <li>Graduate of the Department of Law – Democritus University of Thrace (D.U.TH., 2004)</li>
        </ul>
        <p>Eri Vanioti brings specialist knowledge in Private International and Comparative Law to the firm. Her academic background and practical experience support the firm's cross-border legal work and international client service.</p>`,
  },
  {
    slug: 'maria-moragianni',
    title: 'Maria Moragianni',
    metaDesc: 'Attorney at Margaropoulos & Associates, Scientia Legis.',
    sub: 'Attorney',
    photo: 'https://static.wixstatic.com/media/c0a6a9_32aaff03601848799fe361187b196d74~mv2.png/v1/crop/x_0,y_53,w_720,h_899/fill/w_415,h_492,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_32aaff03601848799fe361187b196d74~mv2.png',
    bio: `<h1 class="profile-name">Maria Moragianni</h1>
        <p class="profile-role">Attorney – Margaropoulos &amp; Associates, Scientia Legis</p>
        <p>Maria Moragianni is an attorney at Margaropoulos &amp; Associates, contributing to the firm's civil and commercial legal practice. She works alongside the firm's experienced team to provide high-quality legal advice and representation.</p>`,
  },
  {
    slug: 'maria-tsiligiri',
    title: 'Maria Tsiligiri',
    metaDesc: 'Attorney at Margaropoulos & Associates, Scientia Legis.',
    sub: 'Attorney',
    photo: 'https://static.wixstatic.com/media/c0a6a9_f354c2f3ddd740f4a934bc9eb4887016~mv2.jpg/v1/fill/w_415,h_490,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_f354c2f3ddd740f4a934bc9eb4887016~mv2.jpg',
    bio: `<h1 class="profile-name">Maria Tsiligiri</h1>
        <p class="profile-role">Attorney – Margaropoulos &amp; Associates, Scientia Legis</p>
        <p>Maria Tsiligiri is an attorney at Margaropoulos &amp; Associates. She is an active member of the firm's legal team, assisting clients across a broad range of legal matters with dedication and professionalism.</p>`,
  },
  {
    slug: 'sofia-nikolaidou',
    title: 'Sofia Nikolaidou',
    metaDesc: 'Attorney at Margaropoulos & Associates, Scientia Legis.',
    sub: 'Attorney',
    photo: 'https://static.wixstatic.com/media/c0a6a9_f3058b8dbf5549f0a68f119cf12c4156~mv2.jpg/v1/fill/w_415,h_472,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_f3058b8dbf5549f0a68f119cf12c4156~mv2.jpg',
    bio: `<h1 class="profile-name">Sofia Nikolaidou</h1>
        <p class="profile-role">Attorney – Margaropoulos &amp; Associates, Scientia Legis</p>
        <p>Sofia Nikolaidou is an attorney at Margaropoulos &amp; Associates. She serves clients with diligence and care, supporting the firm's commitment to delivering high-quality, personalised legal services.</p>`,
  },
  {
    slug: 'nantia-mihou',
    title: 'Nantia Mihou',
    metaDesc: 'Office Manager & HR specialist at Margaropoulos & Associates, Scientia Legis.',
    sub: 'Office Manager &amp; Human Resources',
    photo: 'https://static.wixstatic.com/media/c0a6a9_127130e3c80b4d2aba846c1e7f8c3a56~mv2.png/v1/fill/w_415,h_472,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/c0a6a9_127130e3c80b4d2aba846c1e7f8c3a56~mv2.png',
    bio: `<h1 class="profile-name">Nantia Mihou</h1>
        <p class="profile-role">Office Manager &amp; Human Resources – Margaropoulos &amp; Associates, Scientia Legis</p>
        <ul>
          <li>Master's Degree in Human Resource Management – Department of Business Administration, University of Macedonia (2022)</li>
          <li>Graduate of the School of Political Sciences, Faculty of Social and Economic Sciences – Aristotle University of Thessaloniki (2010)</li>
        </ul>
        <p>Nantia Mihou manages the firm's office operations and human resources function, ensuring smooth day-to-day administration and a professional environment for both staff and clients.</p>
        <p><strong>Languages:</strong> Greek (native), English; working knowledge of Italian</p>`,
  },
];

const outDir = path.join(__dirname, 'public', 'team');
fs.mkdirSync(outDir, { recursive: true });

for (const p of profiles) {
  const html = page(p.slug, p.title, p.metaDesc, p.sub, p.photo, p.bio);
  const filePath = path.join(outDir, p.slug + '.html');
  fs.writeFileSync(filePath, html);
  console.log('Written:', filePath);
}

console.log(`\nGenerated ${profiles.length} profile pages.`);
