<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useLocale } from '../i18n'
import { getChannels } from '../config/contacts'
import { brief, restoreDraft, saveDraft } from '../composables/useBrief'

const { t } = useLocale()
const channels = getChannels()
const sendChannels = channels.filter((c) => c.key !== 'ig')

const status = reactive({ text: '', kind: '' })
const invalid = reactive({ name: false, contact: false, task: false })
const fields = { name: ref(null), contact: ref(null), task: ref(null) }
const previewEl = ref(null)
const copied = ref(false)
let copyTimer = null

const directions = computed(() => [
  ...t.value.services.items.map((s) => ({ id: s.id, label: s.title })),
  { id: 'unknown', label: t.value.contact.dirUnknown },
])
const dirLabel = computed(() => directions.value.find((d) => d.id === brief.dir)?.label ?? '')
const isFilled = computed(() => [brief.name, brief.contact, brief.task].some((v) => v.trim()))

const message = computed(() => {
  const m = t.value.contact.msg
  return [
    `${m.hi} ${m.me} ${brief.name.trim() || '—'}.`,
    `${m.dir}: ${dirLabel.value}`,
    `${m.budget}: ${t.value.contact.budgets[brief.budget]}`,
    `${m.task}: ${brief.task.trim() || '—'}`,
    `${m.contact}: ${brief.contact.trim() || '—'}`,
  ].join('\n')
})

const hrefs = computed(() => {
  const text = encodeURIComponent(message.value)
  const subject = encodeURIComponent(t.value.contact.msg.subject)
  return Object.fromEntries(
    sendChannels.map((c) => [c.key, c.key === 'em' ? `${c.href}?subject=${subject}&body=${text}` : `${c.href}?text=${text}`]),
  )
})

function validate() {
  let first = null
  for (const key of ['name', 'contact', 'task']) {
    invalid[key] = !brief[key].trim()
    if (invalid[key] && !first) first = key
  }
  if (first) {
    status.text = t.value.contact.msg.error
    status.kind = 'err'
    fields[first].value?.focus()
    return false
  }
  return true
}

function onSend(event, channel) {
  if (!validate()) {
    event.preventDefault()
    return
  }
  status.text = t.value.contact.msg.opened.replace('{c}', channel.name)
  status.kind = 'ok'
}

async function onCopy() {
  if (!validate()) return
  try {
    await navigator.clipboard.writeText(message.value)
    status.text = t.value.contact.msg.copied
    status.kind = 'ok'
    copied.value = true
    window.clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    const range = document.createRange()
    range.selectNodeContents(previewEl.value)
    const selection = getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    status.text = t.value.contact.msg.noCopy
    status.kind = 'err'
  }
}

// снимаем подсветку ошибки, как только поле заполнено
watch(
  () => [brief.name, brief.contact, brief.task],
  () => {
    for (const key of ['name', 'contact', 'task']) if (invalid[key] && brief[key].trim()) invalid[key] = false
    saveDraft()
  },
)
watch(() => [brief.dir, brief.budget], saveDraft)
watch(t, () => {
  status.text = ''
  copied.value = false
})

onMounted(restoreDraft)
onBeforeUnmount(() => {
  window.clearTimeout(copyTimer)
})
</script>

<template>
  <section class="band" id="contact" aria-labelledby="h-ct">
    <div class="wrap">
      <h2 id="h-ct">{{ t.contact.title }}</h2>
      <p class="lead">{{ t.contact.lead }}</p>
      <div class="grid">
        <form novalidate @submit.prevent>
          <label class="fl" :class="{ 'is-invalid': invalid.name }">
            <span>{{ t.contact.fields.name }}</span>
            <input
              :ref="fields.name"
              v-model="brief.name"
              name="name"
              autocomplete="name"
              required
              :aria-invalid="invalid.name"
            />
            <span v-if="invalid.name" class="field-err">{{ t.contact.required }}</span>
          </label>

          <label class="fl" :class="{ 'is-invalid': invalid.contact }">
            <span>{{ t.contact.fields.contact }}</span>
            <input
              :ref="fields.contact"
              v-model="brief.contact"
              name="contact"
              autocomplete="tel"
              required
              :placeholder="t.contact.fields.contactPh"
              :aria-invalid="invalid.contact"
            />
            <span v-if="invalid.contact" class="field-err">{{ t.contact.required }}</span>
          </label>

          <div class="fl full">
            <span id="lbl-dir">{{ t.contact.fields.dir }}</span>
            <div class="chips" role="radiogroup" aria-labelledby="lbl-dir">
              <button
                v-for="d in directions"
                :key="d.id"
                type="button"
                role="radio"
                class="chip"
                :class="{ 'is-active': brief.dir === d.id }"
                :aria-checked="brief.dir === d.id"
                @click="brief.dir = d.id"
              >
                {{ d.label }}
              </button>
            </div>
          </div>

          <div class="fl full">
            <span id="lbl-budget">{{ t.contact.fields.budget }}</span>
            <div class="chips" role="radiogroup" aria-labelledby="lbl-budget">
              <button
                v-for="(b, i) in t.contact.budgets"
                :key="i"
                type="button"
                role="radio"
                class="chip"
                :class="{ 'is-active': brief.budget === i }"
                :aria-checked="brief.budget === i"
                @click="brief.budget = i"
              >
                {{ b }}
              </button>
            </div>
          </div>

          <label class="fl full" :class="{ 'is-invalid': invalid.task }">
            <span>{{ t.contact.fields.task }}</span>
            <textarea
              id="f-task"
              :ref="fields.task"
              v-model="brief.task"
              name="task"
              required
              :placeholder="t.contact.fields.taskPh"
              :aria-invalid="invalid.task"
            ></textarea>
            <span v-if="invalid.task" class="field-err">{{ t.contact.required }}</span>
          </label>

          <div class="send">
            <a
              v-for="(c, i) in sendChannels"
              :key="c.key"
              :class="['btn', i === 0 ? 'btn-am' : 'btn-ghost']"
              :href="hrefs[c.key]"
              :target="c.key === 'em' ? undefined : '_blank'"
              :rel="c.key === 'em' ? undefined : 'noopener'"
              @click="onSend($event, c)"
            >
              <svg v-if="c.key === 'wa'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              <svg v-else-if="c.key === 'tg'" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
              <svg v-else viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>{{ t.contact.send[c.key] }}</span>
            </a>
            <button v-if="!sendChannels.length" class="btn btn-am" type="button" @click="onCopy">
              {{ copied ? `${t.contact.send.copiedShort} ✓` : t.contact.send.copy }}
            </button>
          </div>
          <p v-if="status.text" :class="['msg', status.kind]" role="status" aria-live="polite">{{ status.text }}</p>
        </form>

        <div class="side">
          <div class="prev" :class="{ 'is-ready': isFilled }">
            <div class="prev__head">
              <span class="prev__title">
                <span class="prev__dot" aria-hidden="true" />
                <span>{{ t.contact.preview }}</span>
              </span>
              <button
                type="button"
                class="prev__copy"
                :class="{ 'is-copied': copied }"
                @click="onCopy"
              >
                <svg v-if="copied" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <svg v-else viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
                  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                </svg>
                <span>{{ copied ? t.contact.send.copiedShort : t.contact.send.copy }}</span>
              </button>
            </div>
            <output ref="previewEl" :class="{ 'is-empty': !isFilled }">{{ isFilled ? message : t.contact.msg.empty }}</output>
          </div>

          <div v-if="channels.length">
            <h3 class="sub">{{ t.contact.direct }}</h3>
            <ul class="direct">
              <li v-for="c in channels" :key="c.key">
                <a :href="c.href" :target="c.key === 'em' ? undefined : '_blank'" :rel="c.key === 'em' ? undefined : 'noopener'">
                  <b>{{ c.name }}</b>
                  <span class="direct__val">{{ c.value }} <span aria-hidden="true">↗</span></span>
                </a>
              </li>
            </ul>
          </div>
          <p v-else class="dev">{{ t.contact.devNote }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#contact {
  position: relative;
  background: var(--vi);
  color: #fff;
  overflow: hidden;
}

#contact::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(600px 420px at 18% 35%, rgb(167 139 250 / 0.22), transparent 70%),
    radial-gradient(500px 360px at 85% 75%, rgb(255 194 61 / 0.12), transparent 72%);
}

#contact .wrap {
  position: relative;
  z-index: 1;
}

.lead { color: #dcd0ff; }

.grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 32px 48px;
  margin-top: 36px;
  align-items: start;
}

form {
  background: var(--panel);
  color: var(--ink);
  border: 1px solid color-mix(in srgb, var(--line) 80%, #fff 20%);
  border-radius: 24px;
  padding: clamp(22px, 3.2vw, 34px);
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  box-shadow: 0 24px 60px rgb(10 6 24 / 0.28);
}

.fl {
  display: grid;
  gap: 8px;
  font-weight: 600;
  font-size: 14px;
  align-content: start;
}

.fl > span:first-child {
  color: var(--mut);
  font-size: 13px;
  letter-spacing: 0.01em;
}

.full { grid-column: 1 / -1; }

input, textarea {
  font: 16px/1.45 var(--font);
  color: var(--ink);
  background: var(--bg);
  border: 1.5px solid var(--line);
  border-radius: 12px;
  padding: 12px 14px;
  min-height: 48px;
  width: 100%;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
}

input:hover, textarea:hover {
  border-color: color-mix(in srgb, var(--vi2) 45%, var(--line));
}

textarea {
  min-height: 112px;
  max-height: 280px;
  field-sizing: content;
  resize: vertical;
}

input:focus, textarea:focus {
  outline: none;
  border-color: var(--vi2);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--vi2) 24%, transparent);
}

[aria-invalid='true'] {
  border-color: var(--err);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--err) 16%, transparent);
}

.fl.is-invalid input,
.fl.is-invalid textarea {
  animation: field-shake 0.34s ease;
}

@keyframes field-shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  50% { transform: translateX(4px); }
  75% { transform: translateX(-3px); }
}

.field-err {
  font-size: 12px;
  font-weight: 500;
  color: var(--err);
}

.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  appearance: none;
  font: 500 14px/1.2 var(--font);
  color: var(--ink);
  background: var(--bg);
  border: 1.5px solid var(--line);
  border-radius: 999px;
  padding: 10px 16px;
  min-height: 40px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.15s ease;
}

.chip:hover {
  border-color: var(--vi2);
  transform: translateY(-1px);
}

.chip.is-active {
  background: var(--am);
  border-color: var(--am);
  color: var(--amk);
  font-weight: 600;
}

.send {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 4px;
}

.send .btn {
  transition: transform 0.18s ease, background-color 0.2s ease, border-color 0.2s ease;
}

.send .btn:hover {
  transform: translateY(-1px);
}

.send .btn-ghost {
  color: var(--vi2);
  border-color: color-mix(in srgb, var(--vi2) 45%, transparent);
}

.send .btn-ghost:hover {
  border-color: var(--vi2);
}

.msg {
  grid-column: 1 / -1;
  font-size: 14px;
  margin: 0;
}
.msg.err { color: var(--err); }
.msg.ok { color: var(--ok); }

.side { display: grid; gap: 24px; }

.prev {
  background: rgb(255 255 255 / 0.08);
  backdrop-filter: blur(12px);
  border: 1px solid rgb(255 255 255 / 0.18);
  border-radius: 20px 20px 20px 6px;
  padding: 18px 20px 20px;
  transition: border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease;
}

.prev.is-ready {
  background: rgb(255 255 255 / 0.11);
  border-color: rgb(255 255 255 / 0.28);
  box-shadow: 0 16px 40px rgb(10 6 24 / 0.22);
}

.prev__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgb(255 255 255 / 0.12);
}

.prev__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font: 600 14px var(--font);
  color: #dcd0ff;
}

.prev__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.35);
  transition: background-color 0.25s ease, box-shadow 0.25s ease;
}

.prev.is-ready .prev__dot {
  background: var(--am);
  box-shadow: 0 0 10px rgb(255 194 61 / 0.75);
}

.prev__copy {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgb(255 255 255 / 0.2);
  background: rgb(255 255 255 / 0.08);
  color: #fff;
  font: 500 12px/1 var(--font);
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.prev__copy:hover {
  background: rgb(255 255 255 / 0.18);
  border-color: rgb(255 255 255 / 0.35);
}

.prev__copy.is-copied {
  background: var(--am);
  border-color: var(--am);
  color: var(--amk);
}

.sub { font: 600 14px var(--font); color: #dcd0ff; margin-bottom: 10px; }

output {
  display: block;
  white-space: pre-wrap;
  font-size: 15px;
  line-height: 1.55;
  color: #f4f0ff;
  min-height: 6em;
  user-select: all;
}

output.is-empty {
  color: rgb(244 240 255 / 0.6);
}

.direct { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }

.direct a {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  padding: 14px 18px;
  min-height: 52px;
  border-radius: 14px;
  background: rgb(255 255 255 / 0.09);
  border: 1px solid rgb(255 255 255 / 0.14);
  text-decoration: none;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.18s ease;
}

.direct a:hover {
  background: rgb(255 255 255 / 0.16);
  border-color: rgb(255 255 255 / 0.28);
  transform: translateY(-1px);
}

.direct__val {
  color: #dcd0ff;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.dev { background: var(--am); color: var(--amk); border-radius: 12px; padding: 12px 14px; font-size: 14px; }

@media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
@media (max-width: 520px) { form { grid-template-columns: 1fr; } }
</style>
