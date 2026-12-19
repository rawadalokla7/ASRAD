import { content } from './content.mjs'
import { writeFileSync, mkdirSync } from 'node:fs'
import { format } from 'prettier'
function render(en, content) {
  const t = (a, b) => (en ? b : a)
  const { services, projects } = content(t)
  const lang = t('ar', 'en'),
    dir = t('rtl', 'ltr'),
    base = en ? '../' : './',
    site = 'https://rawadalokla7.github.io/ASRAD/',
    url = site + (en ? 'en/' : '')
  const title = t('أسراد | هويات بصرية وتصميم مواقع', 'ASRAD | Brand identity & digital design')
  const description = t(
    'معرض رواد خالد العقلة لتصميم الهويات والتغليف وتطوير المواقع العربية والإنكليزية. استكشف ثماني دراسات تصميم وجهّز موجز مشروعك.',
    'Eight independent identity, packaging and website studies by Rawad Khaled Alokla. Explore the work and prepare your project brief.',
  )
  const svg = (d) =>
    `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="${d}"/></svg>`
  const arrow = svg('M5 19 19 5M6 5h13v13')
  const brand = `<a class="word" href="#hero" aria-label="${t('أسراد، البداية', 'ASRAD, home')}"><span lang="en">ASRAD</span><em>أسراد</em></a>`
  const pic = (name, alt, hero = false) =>
    `<img width="1440" height="840" src="${base}media/${name}-1440.webp" srcset="${base}media/${name}-640.webp 640w, ${base}media/${name}-1440.webp 1440w" sizes="${hero ? '(max-width:740px) 100vw, 70vw' : '(max-width:740px) 100vw, 48vw'}" ${hero ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} alt="${alt}">`
  const controls = `<button type="button" class="circle previous" aria-label="${t('السابق', 'Previous')}">←</button><span dir="ltr" class="counter"></span><button type="button" class="circle next" aria-label="${t('التالي', 'Next')}">→</button>`
  const nav = [
    ['works', t('الأعمال', 'Work')],
    ['services', t('الخدمات', 'Services')],
    ['about', t('عن أسراد', 'About')],
    ['contact', t('تواصل', 'Contact')],
  ]
  const serviceOptions = services
    .map(([value, label]) => `<option value="${value}">${label}</option>`)
    .join('')
  const filters = [
    t('الكل', 'All'),
    t('هويات', 'Identity'),
    t('مواقع', 'Web'),
    t('حملات ومحتوى', 'Campaigns & social'),
  ]
  const alt = projects[0][6].split('|')[0]
  return `<!doctype html>
<html lang="${lang}" dir="${dir}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#071e18">
<title>${title}</title><meta name="description" content="${description}">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="ar" href="${site}"><link rel="alternate" hreflang="en" href="${site}en/"><link rel="alternate" hreflang="x-default" href="${site}">
<meta property="og:type" content="website"><meta property="og:url" content="${url}"><meta property="og:title" content="${title}"><meta property="og:description" content="${description}"><meta property="og:image" content="${site}media/cover.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/webp" href="${base}media/asrad-logo-120.webp">
<link rel="preload" href="${base}media/${en ? 'latin' : 'display'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}style.css"><script defer src="${base}script.js"></script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, url, inLanguage: lang, description, author: { '@type': 'Person', name: 'Rawad Khaled Alokla', url: 'https://github.com/rawadalokla7' }, hasPart: projects.map(([id, , name, , , files]) => ({ '@type': 'CreativeWork', name, url: url + '#project-' + id, image: site + 'media/' + files.split(' ')[0] + '-1440.webp' })) })}</script></head>
<body><a class="skip" href="#works">${t('انتقل للأعمال', 'Skip to work')}</a>
<header><div class="wrap bar">${brand}
<nav id="links">${nav.map(([id, label]) => `<a href="#${id}">${label}</a>`).join('')}</nav>
<div class="actions">
<button type="button" id="sound" aria-label="${t('صوت التفاعل', 'Interaction sound')}" aria-pressed="false">${svg('M2 9h4l5-4v14l-5-4H2ZM16 9l6 6m0-6-6 6')}</button>
<button type="button" id="theme" aria-pressed="false" aria-label="${t('المظهر الفاتح', 'Light mode')}">${svg('M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0')}</button>
<a id="locale" lang="${en ? 'ar' : 'en'}" href="${en ? '../' : 'en/'}">${t('EN', 'عربي')}</a>
<a class="cta line topcta" href="#contact">${t('ابدأ مشروعك', 'Start a project')} ${arrow}</a>
<button id="menu" aria-controls="links" aria-expanded="false" aria-label="${t('القائمة', 'Menu')}">${svg('M2 8h20M2 16h20')}</button></div></div></header>
<main>
<section id="hero" aria-labelledby="headline"><div class="wrap lead">
<div class="pitch"><div class="eyebrow">${t('أسراد للتصميم  ·  دمشق', 'ASRAD Design  ·  Damascus')}</div>
<h1 id="headline">${t('هوية تُعرَف<br>من أوّل نظرة.', 'Distinct by<br>design.')}</h1>
<p>${t('أصمّم الهويّات والمواقع، من أوّل نقش على العبوة إلى تجربة الشراء على الهاتف.', 'I design identities and websites that carry a brand from the smallest mark on a box to a full experience on screen.')}</p>
<div class="buttons"><a class="cta" href="#works">${t('استكشف الأعمال', 'Explore work')}${arrow}</a><a href="#contact" class="under">${t('اطلب عرض سعر', 'Request a quote')}</a></div></div>
<div class="stage"><div class="photo"><a href="#project-milan" id="cover">${pic('milan_brand_1', alt, true)}</a><button type="button" class="circle" id="autoplay" aria-label="${t('عرض تلقائي', 'Slideshow')}" aria-pressed="false">${svg('M6 4l13 8-13 8Z')}</button></div>
<div class="caption"><a href="#project-milan" id="featured" aria-live="polite">${projects[0][2]} ${arrow}</a><div class="controls" dir="ltr">${controls}</div></div></div>
</div></section>
<section id="works" class="wrap section"><div class="row"><div><div class="eyebrow">${t('دراسات تصميم مستقلة', 'Independent design studies')}</div><h2>${t('أعمال مختارة', 'Selected work')}</h2></div>
<div class="filters" role="group" aria-label="${t('فلترة المشاريع', 'Filter work')}">${filters.map((v, i) => `<button data-filter="${i}" aria-pressed="${!i}">${v}</button>`).join('')}<span class="sr" id="count" aria-live="polite"></span></div></div>
<div class="grid">${projects
    .map(
      (
        [id, s, name, concept, desc, files, alts],
        i,
      ) => `<article data-group="${s === 0 ? 1 : s === 1 ? 2 : 3}" data-key="${id}" data-service="${services[s][0]}" data-images="${files}" data-alts="${alts}">
<a href="#project-${id}" class="project"><div class="photo">${pic(files.split(' ')[0], alts.split('|')[0])}<span class="expand">${arrow}</span></div>
<div class="row"><h3>${name}</h3><span>${services[s][1]}</span></div></a>
<template><p class="eyebrow">${t('دراسة تصميم', 'Design study')} · 0${i + 1}</p><h2 id="case-name">${name}</h2><h3>${concept}</h3><p>${desc}</p></template>
</article>`,
    )
    .join('')}</div></section>
<section class="cream section" id="services"><div class="wrap split">
<div><div class="eyebrow">${t('من الفكرة إلى التسليم', 'From brief to delivery')}</div><h2>${t('الخدمات', 'Services')}</h2><div class="photo" id="service-photo">${pic(services[0][4], services[0][1])}</div></div>
<div>${services.map(([id, name, desc, out, image], i) => `<details data-photo="${image}" ${i === 0 ? 'open' : ''}><summary><small dir="ltr">0${i + 1}</small>${name}</summary><p>${desc}</p><p><strong>${t('المخرجات المقترحة', 'Possible deliverables')}</strong><br>${out}</p><a class="under request" data-service="${id}" href="#contact">${t('اختر هذه الخدمة', 'Choose this service')} ${arrow}</a></details>`).join('')}</div></div></section>
<section class="wrap section split" id="about"><div class="photo">${pic('asrad_concept', t('غلاف أخضر بتفاصيل هندسية ذهبية', 'Green cover with gold geometry'))}</div>
<div><div class="eyebrow">${t('عن أسراد', 'About ASRAD')}</div><h2>${t('تصميم وبرمجة<br>بيد واحدة.', 'Design and code,<br>in one place.')}</h2>
<p>${t('أنا رواد خالد العقلة، مهندس معلوماتية ومطوّر واجهات من سوريا. أنشأت أسراد لأعرض كيف تنتقل الهوية من الطباعة إلى تجربة رقمية بالعربية والإنكليزية. الأعمال المعروضة دراسات شخصية.', 'I’m Rawad Khaled Alokla, a front-end developer and Informatics Engineering graduate based in Syria. ASRAD is my independent exploration of how identities move from print to bilingual digital experiences. The projects shown are personal studies.')}</p>
<a class="under" href="https://rawadalokla7.github.io/Rawad-Portfolio/${en ? '?lang=en' : ''}">${t('معرض أعمالي البرمجية', 'My development portfolio')} ${arrow}</a></div></section>
<section class="wrap section split" id="contact"><div><div class="eyebrow">${t('طلب عرض سعر', 'Request a quote')}</div><h2>${t('ما الذي تفكّر فيه؟', 'What are you planning?')}</h2>
<p>${t('احكِ لي عن منتجك والنتيجة التي تحتاجها. نحدّد النطاق والتكلفة ووقت التسليم قبل بدء العمل.', 'Share your product and what you need. We’ll agree on the scope, cost and timing before work begins.')}</p>
<address><a href="mailto:asrad901@gmail.com">asrad901@gmail.com ${arrow}</a><a href="https://wa.me/963935878256">WhatsApp ${arrow}</a><a href="https://www.instagram.com/asradofficial">Instagram ${arrow}</a></address></div>
<form id="contact-form" method="post" action="#contact">
<div class="fields">
<label>${t('الاسم', 'Name')}<input id="form-name" autocomplete="name" maxlength="100" required dir="auto"></label>
<label>${t('الهاتف مع رمز الدولة', 'Phone with country code')}<input id="form-phone" required maxlength="40" type="tel" autocomplete="tel" dir="ltr" placeholder="+963 …"></label>
<label>${t('البريد الإلكتروني', 'Email')}<input required type="email" autocomplete="email" maxlength="254" id="form-email" dir="ltr"></label>
<label>${t('الخدمة', 'Service')}<select id="form-service">${serviceOptions}</select></label>
</div>
<input tabindex="-1" hidden id="form-website" autocomplete="off" aria-hidden="true">
<fieldset><legend>${t('ميزانيتك التقديرية بالريال السعودي · اختيارية', 'Your estimated budget in SAR · optional')}</legend><div class="budgets" dir="ltr">${['3,000', '5,000', '7,000', '10,000+'].map((v) => `<button type="button" data-budget="${v}" aria-pressed="false">${v}</button>`).join('')}</div><small>${t('يمكنك إلغاء اختيار الميزانية بالضغط مجدداً. هذه الأرقام ليست أسعاراً ثابتة.', 'Select again to clear. These are budget preferences, not quoted prices.')}</small></fieldset>
<fieldset><legend>${t('الموعد الذي تفضّله · اختياري', 'Preferred timing · optional')}</legend><div class="timeline">${[t('خلال أسبوعين', 'Within 2 weeks'), t('خلال شهر', 'Within a month'), t('مرن', 'Flexible')].map((v) => '<button type="button" aria-pressed="false" data-time="' + v + '">' + v + '</button>').join('')}</div></fieldset><div id="reference" hidden><span></span><button type="button">${t('إزالة المثال', 'Remove example')}</button></div>
<label>${t('تفاصيل المشروع', 'Project details')}<textarea id="form-message" rows="4" dir="auto" required maxlength="3200" placeholder="${t('المنتج، الجمهور، المطلوب والموعد المتوقع…', 'Product, audience, deliverables and target date…')}"></textarea></label>
<details class="privacy"><summary>${t('راجع الموجز قبل الإرسال', 'Preview your brief')}</summary><p id="draft"></p></details><details class="privacy"><summary>${t('كيف تُستخدم بياناتك؟', 'How is your data used?')}</summary><p>${t('عند الإرسال تُحفظ بيانات التواصل والموجز في خدمة استقبال طلبات رواد للرد عليك. لا تضع كلمات مرور أو بيانات دفع. لطلب حذف بياناتك راسل البريد المذكور. يمكنك نسخ الموجز دون إرساله.', 'Submitting stores your contact details and brief in Rawad’s enquiry service for a reply. Do not include passwords or payment details. Contact the listed email to request removal. Copying the brief does not submit it.')}</p></details>
<div class="buttons"><button id="submit" class="cta" disabled>${t('إرسال الطلب', 'Send request')} ${arrow}</button><button type="button" class="under" id="copy">${t('نسخ الموجز', 'Copy brief')}</button></div>
<div role="status" id="status"></div><span class="copy-status" role="status"></span><a id="email-fallback" class="under" hidden>${t('افتح مسودّة بريد', 'Open email draft')}</a>
<noscript>${t('استخدم البريد الإلكتروني إذا لم يعمل النموذج.', 'Please contact me by email when JavaScript is unavailable.')}</noscript></form></section></main>
<footer class="wrap row">${brand}<span>© ASRAD · Rawad Khaled Alokla</span><a href="#hero">${t('العودة للأعلى', 'Back to top')} ↑</a></footer>
<dialog id="case" aria-labelledby="case-name"><button class="circle close" aria-label="${t('إغلاق', 'Close')}">×</button><div class="case-layout"><div><div class="viewer"><img alt=""></div><div class="controls" dir="ltr">${controls}</div></div><div><div class="story"></div><a class="cta" id="similar" href="#contact">${t('أريد مشروعاً مشابهاً', 'Start a similar project')}${arrow}</a><button type="button" id="share" class="under">${t('نسخ رابط المشروع', 'Copy project link')}</button><span role="status"></span></div></div></dialog>
</body></html>`
}
mkdirSync('en', { recursive: true })
for (const en of [false, true])
  writeFileSync(
    (en ? 'en/' : '') + 'index.html',
    await format(render(en, content), {
      parser: 'html',
      printWidth: 110,
      htmlWhitespaceSensitivity: 'ignore',
    }),
  )
