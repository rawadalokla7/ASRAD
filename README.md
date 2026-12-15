# ASRAD · أسراد

**An independent Arabic design portfolio by [Rawad Khaled Alokla](https://github.com/rawadalokla7)**

[Explore the site](https://rawadalokla7.github.io/ASRAD/) · [Markup](index.html) · [Interaction logic](script.js) · [Styles](style.css)

![ASRAD visual identity](images/ASRAD-1.png)

## Design question

How can a visitor explore a visual identity and describe a project from a phone? I designed this independent concept around two tasks. A visitor filters a gallery of sample work, then selects a service and budget to prepare a brief. The visual examples are personal design exercises.

## How the interface handles failure

- **Arabic layout** — Right-to-left navigation and forms, with GSAP for scroll animation.
- **Submission** — The form waits for a successful response containing a valid receipt before showing a short reference.
- **Unconfirmed requests** — Visitors can copy their brief or open an email draft if the service does not confirm the request.

## Review locally

Run `python -m http.server 8080 --bind 127.0.0.1` from the repository root and open `http://127.0.0.1:8080/`. Try the gallery filters, narrow the viewport, then check the form using the keyboard. The form uses a live external intake service. Stop before submission or mock the network request during testing.

## عن المشروع

أسراد تجربة شخصية في تصميم واجهات عربية وتطويرها باستخدام HTML وCSS وJavaScript. صمّمت معرضاً لمفاهيم بصرية تجريبية، وربطت اختيار الخدمة والميزانية بموجز يمكن نسخه. لا يظهر رقم المتابعة إلا بعد تأكيد الحفظ.

[More independent projects](https://rawadalokla7.github.io/Rawad-Portfolio/) · [LinkedIn](https://www.linkedin.com/in/rawad-alokla/)

© 2026 Rawad Khaled Alokla. All rights reserved.
