// ASRAD page build.
//
// Source of truth for page markup: tools/templates/index.html (Arabic) and
// tools/templates/en/index.html (English). The live pages grew sections
// (Systems/EngGym/Wafra, Motion/AI video ads, USD/SAR budgets, service CTA
// preselect) that the old catalogue renderer in tools/content.mjs did not
// know about, so regenerating from that catalogue deleted live content.
// Until the catalogue is rewritten to cover every section, the templates
// ARE the pages: edit the template, run `npm run build`, and commit both
// the template and the generated page. The build copies bytes verbatim
// (no reformatting), so `git diff --exit-code -- index.html en/index.html`
// after a build proves templates and published pages match exactly.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname } from 'node:path'
import assert from 'node:assert/strict'

const pages = [
  { template: 'tools/templates/index.html', output: 'index.html' },
  { template: 'tools/templates/en/index.html', output: 'en/index.html' },
]

// Regression guards: fail the build rather than publish a page that lost a
// live section or the service-CTA wiring again.
const required = [
  'id="systems"',
  'id="motion"',
  'EngGym',
  'Wafra',
  'class="cta request" data-service="systems"',
  'class="under request" data-service="motion"',
  'id="form-service"',
  'maxlength="32"',
]

for (const { template, output } of pages) {
  const html = readFileSync(template, 'utf8')
  for (const marker of required)
    assert.ok(html.includes(marker), `${template} is missing required marker: ${marker}`)
  mkdirSync(dirname(output), { recursive: true })
  copyFileSync(template, output)
  console.log(`built ${output} from ${template} (${Buffer.byteLength(html)} bytes)`)
}
