# ASRAD · أسراد

An Arabic and English portfolio by [Rawad Khaled Alokla](https://github.com/rawadalokla7). A visitor can open a visual study, select **Start a similar project**, check the prefilled reference and prepare a brief without creating an account.

[العربية](https://rawadalokla7.github.io/ASRAD/) · [English](https://rawadalokla7.github.io/ASRAD/en/) · [Property website study](https://rawadalokla7.github.io/ASRAD/en/#project-rowdah) · [Short film](docs/asrad.mp4)

![Arabic home page](docs/ar.jpg)

<div dir="rtl">

## عن أسراد

معرض شخصي لثماني دراسات في الهويات والتغليف وتصميم المواقع والمحتوى. اختر مثالاً ثم اضغط «أريد مشروعاً مشابهاً» لنقل اسم المشروع والخدمة إلى الموجز. الميزانية والموعد اختياريان. يُعرض رقم متابعة بعد تأكيد خدمة الاستقبال، ويمكن نسخ النص أو فتح مسوّدة بريد إذا تعذر التأكيد.

</div>

## Design and engineering

- **Two static pages.** [The shared template](tools/build.mjs) renders both directions from [one catalogue](tools/content.mjs). Both pages provide language metadata, canonical links and structured collection data.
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

[The browser suite](tools/check.mjs) checks both languages at nine widths, accessibility rules with axe, service selection, project navigation and mocked form responses. No test creates a live enquiry. The published form is connected to a separate live intake endpoint. Use synthetic data with interception for development.

![Project detail](docs/study-en.jpg)
