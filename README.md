# ASRAD · أسراد

An Arabic and English portfolio by [Rawad Khaled Alokla](https://github.com/rawadalokla7). A visitor can open a visual study, select **Start a similar project**, check the prefilled reference and prepare a brief without creating an account.

[العربية](https://rawadalokla7.github.io/ASRAD/) · [English](https://rawadalokla7.github.io/ASRAD/en/) · [Property website study](https://rawadalokla7.github.io/ASRAD/en/#project-rowdah) · [Short film](docs/asrad.mp4)

![Arabic home page](docs/ar.jpg)

<div dir="rtl">

## عن أسراد

معرض شخصي لثماني دراسات في الهويات والتغليف وتصميم المواقع والمحتوى. اختر مثالاً ثم اضغط «أريد مشروعاً مشابهاً» لنقل اسم المشروع والخدمة إلى الموجز. الميزانية والموعد اختياريان. يُعرض رقم متابعة بعد تأكيد خدمة الاستقبال، ويمكن نسخ النص أو فتح مسوّدة بريد إذا تعذر التأكيد.

</div>

## Design and engineering

- **Two static pages, three pillars.** Systems (EngGym, Wafra), Motion (AI video ads) and visual identity sit under one ASRAD umbrella in Arabic and English. Page markup lives in [tools/templates/](tools/templates/) (`index.html`, `en/index.html`); [tools/build.mjs](tools/build.mjs) copies the templates to the published pages byte-for-byte and fails if a live section or the service-CTA wiring goes missing. Edit the template, run `npm run build`, and commit template and generated page together — CI rebuilds and requires a clean diff. (The older catalogue renderer, tools/content.mjs, predates the Systems/Motion sections and is no longer used by the build.)
- **An editorial gallery.** A native dialog supports project permalinks, Back, Escape, arrow keys and horizontal swipes. The feature carousel starts paused, respects reduced motion and pauses in background tabs. Audio is opt-in.
- **Local assets.** Cairo and Noto Naskh Arabic are self-hosted under the included font licenses. Responsive WebP exports keep the original PNGs intact. The UI requires no runtime CSS compiler, external fonts or third-party scripts.
- **A recoverable enquiry flow.** The form sends only the existing six-field contract. Confirmation requires HTTP 201, an explicit success flag and a receipt. A failed response leaves the draft intact. Editing while a request is pending cannot reset the newer draft.
- **Scope.** These are independent studies. The work is not presented as commissioned client results. The enquiry API runs separately from this repository.

| Arabic on mobile | English on mobile |
| --- | --- |
| ![Arabic](docs/ar-mobile.jpg) | ![English](docs/en-mobile.jpg) |

## Run and verify

Use Node.js 22, npm and an installed Chrome or Chromium browser. Set CHROME_PATH when it is outside the standard locations.

```sh
npm ci --ignore-scripts
npm run build
npm test
npm start
```

Open [the local server](http://127.0.0.1:4173/). Regenerate media with `node tools/assets.mjs` after changing source artwork. Set SHOTS=1 when running tests to refresh review images.

[The browser suite](tools/check.mjs) checks both languages at nine widths, accessibility rules with axe, service selection (including the Systems/Motion section CTAs preselecting their service), project navigation and mocked lead/visit-tracking responses. No test creates a live enquiry or reaches the real intake endpoint. The published form is connected to a separate live intake endpoint. Use synthetic data with interception for development.

![Project detail](docs/study-en.jpg)
