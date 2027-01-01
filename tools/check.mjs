import { chromium } from 'playwright-core'
import { createRequire } from 'node:module'
import { existsSync, mkdirSync } from 'node:fs'
import { server } from './server.mjs'
import assert from 'node:assert/strict'
const require = createRequire(import.meta.url)
const b = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    [
      'C:/Program Files/Google/Chrome/Application/chrome.exe',
      '/usr/bin/google-chrome',
      '/usr/bin/chromium',
    ].find(existsSync),
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const url = 'http://127.0.0.1:' + server.address().port + '/'
const p = await b.newPage({ reducedMotion: 'reduce' })
p.setDefaultTimeout(12000)
const issues = []
p.on('pageerror', (e) => issues.push(e.message))
p.on('response', (r) => {
  if (r.url().startsWith(url) && r.status() >= 400) issues.push([r.status(), r.url()])
})
let gate
let status = 201,
  receipt = '6bee731c-8e88-4416-b7fc-b820aa42b248',
  payload,
  calls = 0,
  tracks = 0
// The live site posts leads to the intake Worker root and anonymous visit
// counts to its /track path. Mock exactly those two endpoints; anything
// else external is a failure. No test reaches the real Worker.
const worker = 'https://asrad-leads.rawadalo777.workers.dev'
await p.route('**/*', async (r) => {
  const target = r.request().url()
  if (target.startsWith(url)) return r.continue()
  if (target === worker + '/track') {
    tracks++
    return r.fulfill({
      status: 201,
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: { ok: true },
    })
  }
  if (target !== worker + '/') {
    issues.push('External dependency ' + target)
    return r.abort()
  }
  payload = r.request().postDataJSON()
  calls++
  if (gate) await gate
  await r.fulfill({ status, headers: { 'Access-Control-Allow-Origin': '*' }, json: { ok: true, receipt } })
})
const size = async (width, height = 900) => {
  await p.setViewportSize({ width, height })
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(70)
}
const fit = async (name) => {
  const width = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  if (width > 1) issues.push([name, width])
}
const audit = async (label) => {
  if (!(await p.evaluate(() => !!window.axe)))
    await p.addScriptTag({ path: require.resolve('axe-core/axe.min.js') })
  const found = await p.evaluate(async () =>
    (
      await window.axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
      })
    ).violations.map((v) => [v.id, v.nodes.length, v.nodes[0].html.slice(0, 100)]),
  )
  if (found.length) issues.push([label, ...found])
  console.log(label, JSON.stringify(found))
}
const shot = async (n) => {
  if (!process.env.SHOTS) return
  mkdirSync('docs', { recursive: true })
  await p.screenshot({ path: 'docs/' + n + '.jpg', quality: 90 })
}
const click = (s) => p.locator(s).first().click()
try {
  for (const en of [false, true]) {
    const lang = en ? 'en' : 'ar'
    await size(1440)
    await p.goto(url + (en ? 'en/' : ''))
    await p.evaluate(() => document.fonts.ready)
    await shot(lang)
    await audit(lang)
    console.log(
      'Initial bytes',
      await p.evaluate(() =>
        performance.getEntriesByType('resource').reduce((s, r) => s + r.transferSize, 0),
      ),
    )
    // Section CTAs must preselect their own service in the request form
    // (and clear any budget chosen for a different service).
    await click('[data-budget]')
    await click('a.request[data-service="motion"]')
    assert.equal(await p.inputValue('#form-service'), 'motion')
    assert.equal(await p.locator('[data-budget][aria-pressed=true]').count(), 0)
    await click('a.request[data-service="systems"]')
    assert.equal(await p.inputValue('#form-service'), 'systems')
    assert.equal(await p.getAttribute('#form-phone', 'maxlength'), '32')
    assert.ok(tracks >= 1, 'visit tracking was not mocked/called')
    tracks = 0
    for (const width of [320, 375, 390, 540, 740, 768, 820, 1024, 1440]) {
      await size(width, 844)
      await fit([lang, width])
      if (width === 390) await shot(lang + '-mobile')
    }
    assert.ok(!(await p.isVisible('#menu')))
    await click('.stage .next')
    assert.equal(await p.getAttribute('#cover', 'href'), '#project-rowdah')
    await click('.stage .previous')
    for (const [i, n] of [8, 3, 2, 3, 8].entries()) {
      await click('[data-filter="' + (i % 4) + '"]')
      assert.equal(await p.locator('article[data-key]:visible').count(), n)
    }
    await click('.project')
    await p.waitForSelector('dialog[open]')
    await p.locator('.viewer img').evaluate((i) => i.decode())
    await shot('study-' + lang)
    await audit('study')
    await p.keyboard.press('ArrowRight')
    assert.match(await p.getAttribute('.viewer img', 'src'), /milan_brand_2/)
    await p.keyboard.press('Escape')
    await p.locator('dialog').waitFor({ state: 'hidden' })
    await size(390, 844)
    await click('#menu')
    await click('#links a[href="#services"]')
    assert.equal(await p.getAttribute('#menu', 'aria-expanded'), 'false')
    await click('#services details:nth-child(2) summary')
    await click('#services details:nth-child(2) .request')
    assert.equal(await p.inputValue('#form-service'), 'web-development')
    await click('#theme')
    await audit('light-mobile')
    await click('#theme')
    await p.goto(url + (en ? 'en/' : '') + '#project-zaryab')
    await p.waitForSelector('dialog[open]')
    await fit('dialog')
    await click('#similar')
    assert.equal(await p.inputValue('#form-service'), 'visual-identity')
    await p.locator('#reference').waitFor()
    assert.deepEqual(issues, [])
    await p.fill('#form-name', 'Demo')
    await p.fill('#form-phone', '123')
    await p.fill('#form-email', 'test@example.org')
    await p.fill('#form-message', 'A private draft for QA')
    await click('#submit')
    assert.equal(calls, 0)
    await p.fill('#form-phone', '+١٢٣٤٥٦٧٨٩')
    await click('[data-budget]')
    await click('[data-budget]')
    assert.equal(await p.locator('[data-budget][aria-pressed=true]').count(), 0)
    await click('[data-time]')
    assert.ok((await p.textContent('#draft')).includes('private draft'))
    status = 503
    await click('#submit')
    await p.locator('#email-fallback').waitFor()
    assert.equal(await p.inputValue('#form-name'), 'Demo')
    status = 201
    receipt = 'invalid'
    await click('#submit')
    await p.waitForFunction(() => !document.querySelector('#submit').disabled)
    assert.ok(await p.isVisible('#email-fallback'))
    receipt = '6bee731c-8e88-4416-b7fc-b820aa42b248'
    await click('#submit')
    await p.getByText(/6BEE731C/).waitFor()
    assert.equal(payload.source, 'asrad')
    assert.ok(payload.subject.includes(en ? 'Within two weeks' : 'خلال أسبوعين'))
    assert.ok(payload.subject.includes(en ? 'Zaryab' : 'زرياب'))
    assert.equal(await p.inputValue('#form-name'), '')
    assert.equal(calls, 3)
    let release
    gate = new Promise((resolve) => {
      release = resolve
    })
    await p.fill('#form-name', 'Test')
    await p.fill('#form-phone', '+963 00000000')
    await p.fill('#form-email', 'test@example.org')
    await p.fill('#form-message', 'Original text')
    await click('#submit')
    await p.waitForSelector('form[aria-busy=true]')
    await p.fill('#form-message', 'Newer text')
    release()
    await p.getByText(/6BEE731C/).waitFor()
    assert.equal(await p.inputValue('#form-message'), 'Newer text')
    assert.equal(payload.message, 'Original text')
    assert.equal(calls, 4)
    gate = undefined
    calls = 0
  }
  assert.deepEqual(issues, [])
  await p.emulateMedia({ reducedMotion: 'no-preference' })
  await size(1366)
  await p.goto(url)
  await click('#autoplay')
  assert.equal(await p.getAttribute('#autoplay', 'aria-pressed'), 'true')
  await click('.stage .next')
  assert.equal(await p.getAttribute('#autoplay', 'aria-pressed'), 'false')
  assert.deepEqual(issues, [])
  console.log('PASS RTL/LTR | gallery | services | section CTAs | filters | mobile | mocked lead/track and failure paths')
} finally {
  await b.close()
  server.close()
}
