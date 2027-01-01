'use strict'
const $ = (s, root = document) => root.querySelector(s)
const $$ = (s, root = document) => Array.from(root.querySelectorAll(s))
const ar = document.documentElement.lang === 'ar'
const t = (a, b) => (ar ? a : b)
const media = new URL('media/', document.currentScript.src)
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
const links = $('#links'),
  menu = $('#menu'),
  theme = $('#theme'),
  locale = $('#locale')
function toggleMenu(on) {
  links.classList.toggle('open', on)
  menu.setAttribute('aria-expanded', String(on))
}
menu.onclick = () => toggleMenu(!links.classList.contains('open'))
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target)) toggleMenu(false)
})
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && links.classList.contains('open')) {
    toggleMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', (e) => {
  if (!links.contains(e.target) && e.target !== menu) toggleMenu(false)
})
function setTheme(on) {
  document.documentElement.classList.toggle('light', on)
  theme.setAttribute('aria-pressed', String(on))
}
try {
  setTheme(localStorage.getItem('asrad-theme') === 'light')
} catch {}
theme.onclick = () => {
  setTheme(!document.documentElement.classList.contains('light'))
  try {
    localStorage.setItem(
      'asrad-theme',
      document.documentElement.classList.contains('light') ? 'light' : 'dark',
    )
  } catch {}
}
let audio
const sound = $('#sound')
sound.onclick = () => {
  try {
    audio ??= new AudioContext()
    audio.resume()
    const on = sound.getAttribute('aria-pressed') !== 'true'
    sound.setAttribute('aria-pressed', String(on))
    $('path', sound).setAttribute(
      'd',
      'M2 9h4l5-4v14l-5-4H2Z' + (on ? 'M15 8q4 4 0 8M18 5q7 7 0 14' : 'M16 9l6 6m0-6-6 6'),
    )
  } catch {
    sound.hidden = true
  }
}
document.addEventListener('click', (e) => {
  if (!audio || sound.getAttribute('aria-pressed') !== 'true' || !e.target.closest('button,a,summary'))
    return
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime
  osc.frequency.setValueAtTime(660, now)
  osc.frequency.exponentialRampToValueAtTime(320, now + 0.06)
  gain.gain.setValueAtTime(0.034, now)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07)
  osc.connect(gain)
  gain.connect(audio.destination)
  osc.start()
  osc.stop(now + 0.08)
})
const works = $$('article[data-key]')
const project = (el) => ({
  id: el.dataset.key,
  name: $('h3', el).textContent.trim(),
  service: el.dataset.service,
  images: el.dataset.images.split(' '),
  alts: el.dataset.alts.split('|'),
})
const files = works.map(project)
function photo(img, key, alt, adaptive = true) {
  img.alt = alt
  if (adaptive) img.srcset = media + key + '-640.webp 640w, ' + media + key + '-1440.webp 1440w'
  img.src = media + key + '-1440.webp'
  if (!reduced.matches)
    img.animate(
      [
        { opacity: 0.55, transform: 'scale(1.015)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      { duration: 420, easing: 'ease-out' },
    )
}
function carousel(container, render) {
  const track = $('.photo,.viewer', container)
  let start
  track.addEventListener(
    'touchstart',
    (e) => {
      start = e.touches.length === 1 ? e.touches[0] : null
    },
    { passive: true },
  )
  track.addEventListener(
    'touchend',
    (e) => {
      if (!start) return
      const x = e.changedTouches[0].clientX - start.clientX,
        y = e.changedTouches[0].clientY - start.clientY
      start = null
      if (Math.abs(x) > 55 && Math.abs(x) > Math.abs(y) * 1.5) {
        if (e.cancelable) e.preventDefault()
        render(x < 0 ? 1 : -1)
      }
    },
    { passive: false },
  )
  $('.next', container).onclick = () => render(1)
  $('.previous', container).onclick = () => render(-1)
}
const stage = $('.stage'),
  cover = $('#cover'),
  featured = $('#featured')
const picks = [0, 1, 3, 6]
let current = 0
function count(node, i, n) {
  $('.counter', node).textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0')
}
function feature(delta) {
  current = (current + delta + picks.length) % picks.length
  const p = files[picks[current]]
  cover.href = featured.href = '#project-' + p.id
  featured.replaceChildren(p.name + ' ', $('svg', featured))
  photo($('img', cover), p.images[0], p.alts[0])
  count(stage, current, picks.length)
}
count(stage, 0, picks.length)

const autoplay = $('#autoplay')
let timerId,
  playing = false
function updatePlayer() {
  clearInterval(timerId)
  autoplay.disabled = reduced.matches
  if (reduced.matches) playing = false
  autoplay.setAttribute('aria-pressed', String(playing))
  $('path', autoplay).setAttribute('d', playing ? 'M8 5v14M16 5v14' : 'M6 4l13 8-13 8Z')
  if (playing && !document.hidden) timerId = setInterval(() => feature(1), 6000)
}
function pause() {
  playing = false
  updatePlayer()
}
autoplay.onclick = () => {
  playing = !playing
  updatePlayer()
}
document.addEventListener('visibilitychange', updatePlayer)
reduced.addEventListener('change', updatePlayer)
updatePlayer()
carousel(stage, (delta) => {
  pause()
  feature(delta)
})
for (const button of $$('[data-filter]'))
  button.onclick = () => {
    const group = button.dataset.filter
    for (const btn of $$('[data-filter]')) btn.setAttribute('aria-pressed', String(button === btn))
    for (const item of works) item.hidden = group !== '0' && item.dataset.group !== group
    $('#count').textContent = works.filter((x) => !x.hidden).length + t(' مشاريع', ' projects')
  }
const details = $$('#services details')
for (const d of details)
  d.ontoggle = () => {
    if (!d.open) return
    for (const other of details) if (other !== d) other.open = false
    photo($('#service-photo img'), d.dataset.photo, $('summary', d).textContent.trim())
  }
async function copy(value, status) {
  try {
    await navigator.clipboard.writeText(value)
    status.textContent = t('تم النسخ', 'Copied')
  } catch {
    window.prompt(t('انسخ النص', 'Copy text'), value)
  }
}
const modal = $('#case'),
  viewer = $('.viewer img', modal)
let selected,
  index = 0,
  opener = null
function slide(delta) {
  if (!selected) return
  const n = selected.images.length
  index = (index + delta + n) % n
  photo(viewer, selected.images[index], selected.alts[index], false)
  count(modal, index, n)
}
carousel(modal, slide)
modal.addEventListener('keydown', (e) => {
  if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault()
    slide(e.key === 'ArrowRight' ? 1 : -1)
  }
})
function syncRoute() {
  const key = location.hash.slice(9)
  const i = location.hash.startsWith('#project-') ? files.findIndex((p) => p.id === key) : -1
  if (i < 0) {
    if (modal.open) modal.close()
    return
  }
  pause()
  selected = files[i]
  index = 0
  $('.story', modal).replaceChildren($('template', works[i]).content.cloneNode(true))
  $('[role=status]', modal).textContent = ''
  slide(0)
  if (!modal.open) modal.showModal()
  modal.scrollTop = 0
}
function closeProject() {
  if (history.state?.asradCase) {
    history.back()
    return
  }
  history.replaceState(null, '', '#works')
  syncRoute()
  $('#works').scrollIntoView()
}
for (const a of $$('a[href^="#project-"]'))
  a.addEventListener('click', (ev) => {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return
    ev.preventDefault()
    opener = a
    history.pushState({ asradCase: true }, '', a.hash)
    syncRoute()
  })
modal.addEventListener('close', () => {
  if (opener && opener.isConnected) opener.focus({ preventScroll: true })
  opener = null
})
modal.addEventListener('cancel', (e) => {
  e.preventDefault()
  closeProject()
})
$('.close', modal).onclick = closeProject
modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect()
    if (e.clientY < r.top || e.clientY > r.bottom || e.clientX < r.left || e.clientX > r.right)
      closeProject()
  }
})
$('#share').onclick = () => copy(location.href, $('[role=status]', modal))
window.addEventListener('hashchange', syncRoute)
window.addEventListener('popstate', syncRoute)
syncRoute()
locale.onclick = () => {
  locale.hash = location.hash
}
const form = $('#contact-form'),
  submit = $('#submit'),
  service = $('#form-service'),
  statusBox = $('#status'),
  fallback = $('#email-fallback'),
  reference = $('#reference'),
  copyStatus = $('.copy-status')
const field = (id) => $('#form-' + id)
let example = '',
  budget = '',
  timing = '',
  pending = false
function clear() {
  statusBox.textContent = ''
  fallback.hidden = true
  fallback.removeAttribute('href')
  copyStatus.textContent = ''
  preview()
}
function useService(id, ref = '') {
  service.value = id
  budget = ''
  renderBudgets()
  example = ref
  clear()
  reference.hidden = !ref
  $('span', reference).textContent = t('مرجع بصري · ', 'Visual reference · ') + ref
}
$('#similar').onclick = (e) => {
  e.preventDefault()
  useService(selected.service, selected.name)
  opener = null
  modal.close()
  history.replaceState(null, '', '#contact')
  $('#contact').scrollIntoView({ behavior: 'instant' })
  field('name').focus({ preventScroll: true })
}
for (const link of $$('.request')) link.onclick = () => useService(link.dataset.service)
$('button', reference).onclick = () => useService(service.value)
function choose(next) {
  budget = next
  for (const btn of $$('[data-budget]'))
    btn.setAttribute('aria-pressed', String(btn.dataset.budget === next))
  clear()
}
let currency = 'USD'
const budgetTiers = {
  USD: {
    motion: ['150', '300', '500', '1,000+'],
    systems: ['1,500', '3,000', '5,000', '10,000+'],
    default: ['500', '1,000', '1,500', '3,000+'],
  },
  SAR: {
    motion: ['500', '1,000', '2,000', '4,000+'],
    systems: ['5,000', '10,000', '20,000', '40,000+'],
    default: ['1,500', '3,000', '5,000', '10,000+'],
  },
}
function renderBudgets() {
  const tiers = budgetTiers[currency][service.value] || budgetTiers[currency].default
  if (!tiers.includes(budget)) budget = ''
  $('.budgets').replaceChildren(
    ...tiers.map((v) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.dataset.budget = v
      b.textContent = v
      b.setAttribute('aria-pressed', String(v === budget))
      b.onclick = () => choose(budget === v ? '' : v)
      return b
    }),
  )
}
service.addEventListener('change', () => {
  renderBudgets()
  clear()
})
renderBudgets()
for (const btn of $$('[data-currency]'))
  btn.onclick = () => {
    currency = btn.dataset.currency
    for (const b of $$('[data-currency]'))
      b.setAttribute('aria-pressed', String(b.dataset.currency === currency))
    budget = ''
    renderBudgets()
    clear()
  }

function when(v) {
  timing = v
  for (const btn of $$('[data-time]')) btn.setAttribute('aria-pressed', String(v === btn.dataset.time))
  clear()
}
for (const btn of $$('[data-time]'))
  btn.onclick = () => when(timing === btn.dataset.time ? '' : btn.dataset.time)
function payload() {
  const subject = [
    service.selectedOptions[0].textContent.trim(),
    budget ? budget + ' ' + currency : t('ميزانية مفتوحة', 'Budget open'),
    timing,
    example,
  ]
    .filter(Boolean)
    .join(' | ')
  return {
    source: 'asrad',
    name: field('name').value.trim(),
    email: field('email').value.trim(),
    phone: field('phone').value.trim(),
    subject,
    message: field('message').value.trim(),
  }
}
function brief(x) {
  return [x.subject, x.name, x.phone, x.email, '', x.message].join('\n')
}
function preview() {
  $('#draft').textContent = brief(payload())
}
preview()
$('#copy').onclick = () => copy(brief(payload()), copyStatus)
form.addEventListener('input', (e) => {
  e.target.setCustomValidity('')
  clear()
})
form.onsubmit = async (e) => {
  e.preventDefault()
  if (pending || field('website').value) return
  const record = payload()
  for (const k of ['name', 'email', 'phone', 'message']) {
    let error = !record[k] ? t('يرجى ملء هذا الحقل', 'Complete this field') : ''
    if (
      k === 'phone' &&
      (!/^[+\d\s().٠-٩-]+$/.test(record.phone) || record.phone.replace(/[^\d٠-٩]/g, '').length < 6)
    )
      error = t('أدخل رقماً صحيحاً من ستة أرقام على الأقل', 'Enter at least six digits')
    if (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email))
      error = t('تحقّق من البريد', 'Check your email')
    if (error) {
      field(k).setCustomValidity(error)
      field(k).reportValidity()
      return
    }
  }
  clear()
  pending = true
  submit.disabled = true
  form.setAttribute('aria-busy', 'true')
  statusBox.textContent = t('جارٍ إرسال الطلب…', 'Sending…')
  const controller = new AbortController(),
    timer = setTimeout(() => controller.abort(), 14000)
  try {
    const res = await fetch('https://asrad-leads.rawadalo777.workers.dev/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
      body: JSON.stringify(record),
    })
    if (res.status !== 201) throw Error('unconfirmed')
    const data = await res.json()
    if (data.ok !== true || !/^([a-f0-9]{8})-([a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(data.receipt))
      throw Error('invalid receipt')
    const same = JSON.stringify(payload()) === JSON.stringify(record)
    if (same) {
      form.reset()
      when('')
      choose('')
      useService(service.value)
    }
    statusBox.textContent =
      (same
        ? t('تم حفظ طلبك. الرقم المرجعي ', 'Saved. Reference ')
        : t(
            'تم حفظ النسخة السابقة فقط. الرقم المرجعي ',
            'Only the earlier version was saved. Reference ',
          )) + data.receipt.slice(0, 8).toUpperCase()
  } catch {
    const uri =
      'mailto:asrad901@gmail.com?subject=' +
      encodeURIComponent(record.subject) +
      '&body=' +
      encodeURIComponent(brief(record))
    const changed = JSON.stringify(payload()) !== JSON.stringify(record)
    statusBox.textContent = changed
      ? t(
          'لم نتأكد من حفظ النسخة السابقة. راجع التعديلات وانسخ الموجز.',
          'Earlier version unconfirmed. Review your edits and copy the brief.',
        )
      : t(
          'تعذّر تأكيد الاستلام. احتفظ بنسخة من الموجز قبل التواصل بالبريد.',
          'We could not confirm receipt. Copy the brief before contacting us by email.',
        )
    fallback.href = !changed && uri.length < 1900 ? uri : 'mailto:asrad901@gmail.com'
    fallback.hidden = false
  } finally {
    clearTimeout(timer)
    pending = false
    submit.disabled = false
    form.removeAttribute('aria-busy')
  }
}
submit.disabled = false

// Visit analytics: counts page views only, no personal data, no tokens in code.
try {
  fetch('https://asrad-leads.rawadalo777.workers.dev/track', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    keepalive: true,
    body: JSON.stringify({
      path: location.pathname,
      lang: document.documentElement.lang === 'en' ? 'en' : 'ar',
      referrer: document.referrer ? new URL(document.referrer).hostname : '',
      device: matchMedia('(pointer: coarse)').matches ? 'mobile' : 'desktop',
    }),
  }).catch(() => {})
} catch {}
