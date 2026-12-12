<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useLocale } from '../i18n'
import RevealTitle from './RevealTitle.vue'
import { getChannels } from '../config/contacts'
import { brief, restoreDraft, saveDraft } from '../composables/useBrief'
import { crystal } from '../composables/useCrystal'
import { trackEvent } from '../utils/analytics'

const { t } = useLocale()
const channels = getChannels()
const sendChannels = channels.filter((c) => c.key !== 'ig')

const step = ref(0)
const online = ref(null) // null, пока не знаем время: так нет «мигания» при загрузке
const copied = ref(false)
const status = reactive({ text: '', kind: '' })
const invalid = reactive({ name: false, contact: false })
const nameEl = ref(null)
const contactEl = ref(null)
let copyTimer = null
let clockTimer = null

const flow = computed(() => t.value.contact.flow)
const directions = computed(() => [
  ...t.value.services.items.map((s) => ({ id: s.id, label: s.title })),
  { id: 'unknown', label: t.value.contact.dirUnknown },
])
const indexed = (list) => list.map((label, id) => ({ id, label }))

// Что выбираем на шагах 1 и 2: ключ в общем черновике, подпись и варианты
const groups = computed(() => [
  [{ key: 'dir', label: '', items: directions.value }],
  [
    { key: 'when', label: flow.value.whenLabel, items: indexed(flow.value.whens) },
    { key: 'budget', label: t.value.contact.fields.budget, items: indexed(t.value.contact.budgets) },
  ],
])

const message = computed(() => {
  const m = t.value.contact.msg
  const c = t.value.contact
  const dir = directions.value.find((d) => d.id === brief.dir)?.label ?? ''
  const lines = [
    `${m.hi} ${m.me} ${brief.name.trim() || '—'}.`,
    `${m.dir}: ${dir}`,
    `${m.when}: ${flow.value.whens[brief.when]}`,
    `${m.budget}: ${c.budgets[brief.budget]}`,
  ]
  if (brief.task.trim()) lines.push(`${m.task}: ${brief.task.trim()}`)
  lines.push(`${m.contact}: ${brief.contact.trim() || '—'}`)
  return lines.join('\n')
})

const hrefs = computed(() => {
  const text = encodeURIComponent(message.value)
  const subject = encodeURIComponent(t.value.contact.msg.subject)
  return Object.fromEntries(
    sendChannels.map((c) => [c.key, c.key === 'em' ? `${c.href}?subject=${subject}&body=${text}` : `${c.href}?text=${text}`]),
  )
})

function validate() {
  invalid.name = !brief.name.trim()
  invalid.contact = !brief.contact.trim()
  if (!invalid.name && !invalid.contact) return true
  status.text = t.value.contact.msg.error
  status.kind = 'err'
  ;(invalid.name ? nameEl : contactEl).value?.focus()
  return false
}

function onSend(event, channel) {
  if (!validate()) return event.preventDefault()
  status.text = t.value.contact.msg.opened.replace('{c}', channel.name)
  status.kind = 'ok'
  crystal.build = 4
  trackEvent('generate_lead', { channel: channel.key, direction: brief.dir })
}

async function onCopy() {
  if (!validate()) return
  try {
    await navigator.clipboard.writeText(message.value)
    status.text = t.value.contact.msg.copied
    status.kind = 'ok'
    copied.value = true
    crystal.build = 4
    trackEvent('copy_brief', { direction: brief.dir })
    window.clearTimeout(copyTimer)
    copyTimer = window.setTimeout(() => (copied.value = false), 2000)
  } catch {
    status.text = t.value.contact.msg.noCopy
    status.kind = 'err'
  }
}

// Мы в Алматы (UTC+5), на связи с 10:00 до 20:00
function updateClock() {
  const hour = (new Date().getUTCHours() + 5) % 24
  online.value = hour >= 10 && hour < 20
}

watch(
  () => [brief.name, brief.contact],
  () => {
    if (brief.name.trim()) invalid.name = false
    if (brief.contact.trim()) invalid.contact = false
  },
)
watch(() => ({ ...brief }), saveDraft)
// кристалл достраивается вместе с шагами заявки
watch(step, (value) => (crystal.build = value + 1), { immediate: true })
watch(t, () => {
  status.text = ''
  copied.value = false
})

onMounted(() => {
  restoreDraft()
  updateClock()
  clockTimer = window.setInterval(updateClock, 60_000)
})
onBeforeUnmount(() => {
  window.clearTimeout(copyTimer)
  window.clearInterval(clockTimer)
})
</script>

<template>
  <section id="contact" class="band contact" aria-labelledby="h-ct">
    <div class="wrap">
      <RevealTitle id="h-ct">{{ t.contact.title }}</RevealTitle>
      <p class="lead contact__lead">{{ t.contact.lead }}</p>
      <p v-if="online !== null" class="contact__status">
        <span class="contact__dot" :class="{ 'contact__dot--on': online }" aria-hidden="true"></span>{{ online ? flow.online : flow.offline }}
      </p>

      <div class="contact__grid">
        <form class="contact__form" novalidate @submit.prevent>

          <Transition name="contact-pane" mode="out-in">
            <div :key="step" class="contact__pane">
              <h3 class="contact__question">{{ flow.q[step] }}</h3>

              <template v-if="step < 2">
                <div v-for="g in groups[step]" :key="g.key" class="contact__field">
                  <span v-if="g.label" class="contact__label">{{ g.label }}</span>
                  <div class="contact__options" :class="{ 'contact__options--big': step === 0 }" role="radiogroup" :aria-label="g.label || flow.q[step]">
                    <button
                      v-for="o in g.items"
                      :key="o.id"
                      type="button"
                      role="radio"
                      class="contact__option"
                      :class="{ 'contact__option--on': brief[g.key] === o.id }"
                      :aria-checked="brief[g.key] === o.id"
                      @click="brief[g.key] = o.id"
                    >
                      {{ o.label }}
                    </button>
                  </div>
                </div>
              </template>

              <template v-else>
                <div class="contact__row">
                  <label class="contact__field" :class="{ 'is-invalid': invalid.name }">
                    <span class="contact__label">{{ t.contact.fields.name }}</span>
                    <input ref="nameEl" v-model="brief.name" class="contact__input" name="name" autocomplete="name" :aria-invalid="invalid.name" />
                    <span v-if="invalid.name" class="contact__error">{{ t.contact.required }}</span>
                  </label>
                  <label class="contact__field" :class="{ 'is-invalid': invalid.contact }">
                    <span class="contact__label">{{ t.contact.fields.contact }}</span>
                    <input ref="contactEl" v-model="brief.contact" class="contact__input" name="contact" autocomplete="tel" :placeholder="t.contact.fields.contactPh" :aria-invalid="invalid.contact" />
                    <span v-if="invalid.contact" class="contact__error">{{ t.contact.required }}</span>
                  </label>
                </div>
                <label class="contact__field">
                  <span class="contact__label">{{ flow.taskLabel }}</span>
                  <textarea id="f-task" v-model="brief.task" class="contact__input contact__input--area" name="task" :placeholder="t.contact.fields.taskPh"></textarea>
                </label>
                <div class="contact__send">
                  <a
                    v-for="(c, i) in sendChannels"
                    :key="c.key"
                    :class="['btn', i === 0 ? 'btn-am' : 'btn-ghost']"
                    :href="hrefs[c.key]"
                    :target="c.key === 'em' ? undefined : '_blank'"
                    :rel="c.key === 'em' ? undefined : 'noopener'"
                    @click="onSend($event, c)"
                  >{{ t.contact.send[c.key] }}</a>
                  <button v-if="!sendChannels.length" type="button" class="btn btn-am" @click="onCopy">{{ t.contact.send.copy }}</button>
                </div>
              </template>
            </div>
          </Transition>

          <p v-if="status.text" class="contact__msg" :class="`contact__msg--${status.kind}`" role="status">{{ status.text }}</p>

          <div class="contact__nav">
            <button v-if="step > 0" type="button" class="contact__back" @click="step--">{{ flow.back }}</button>
            <span class="contact__count">{{ step + 1 }} / 3</span>
            <button v-if="step < 2" type="button" class="btn btn-am" @click="step++">{{ flow.next }}</button>
          </div>
        </form>

        <aside class="contact__side">
          <div class="contact__ticket">
            <div class="contact__ticket-head">
              <span>{{ t.contact.preview }}</span>
              <button type="button" class="btn btn-ghost contact__copy" :class="{ 'contact__copy--done': copied }" @click="onCopy">
                {{ copied ? t.contact.send.copiedShort : t.contact.send.copy }}
              </button>
            </div>
            <output class="contact__text">{{ message }}</output>
          </div>

          <div v-if="channels.length">
            <h3 class="contact__sub">{{ t.contact.direct }}</h3>
            <ul class="contact__direct">
              <li v-for="c in channels" :key="c.key">
                <a
                  :href="c.href"
                  :target="c.key === 'em' ? undefined : '_blank'"
                  :rel="c.key === 'em' ? undefined : 'noopener'"
                  @click="trackEvent('contact_click', { channel: c.key, location: 'contact_direct' })"
                >
                  <b>{{ c.name }}</b><span>{{ c.value }}</span>
                </a>
              </li>
            </ul>
          </div>
          <p v-else class="contact__dev">{{ t.contact.devNote }}</p>
        </aside>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Плоская фиолетовая полоса, как первый экран: без градиентов, стекла и теней. Структуру задают линии. */
.contact {
  --c-soft: color-mix(in srgb, #fff 74%, transparent);
  --c-line: color-mix(in srgb, #fff 30%, transparent);
  --c-err: #ffb4a8;
  --c-ok: #9ee8c0;
  background: var(--vi);
  color: #fff;
}
.contact__lead { color: var(--c-soft); }
.contact__status { display: flex; align-items: center; gap: 10px; margin-top: 18px; color: var(--c-soft); font-size: 15px; }
.contact__dot { flex: none; width: 8px; height: 8px; border-radius: 50%; background: var(--c-line); }
.contact__dot--on { background: var(--am); }

.contact__grid {
  display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 40px 64px;
  margin-top: 40px; padding-top: 32px; border-top: 1.5px solid #fff; align-items: start;
}
.contact__form { display: grid; gap: 28px; }
.contact__pane { display: grid; gap: 24px; }
.contact-pane-enter-active, .contact-pane-leave-active { transition: opacity 0.18s ease; }
.contact-pane-enter-from, .contact-pane-leave-to { opacity: 0; }

.contact__question { font-size: clamp(22px, 2.6vw, 30px); }
.contact__field { display: grid; gap: 10px; align-content: start; }
.contact__label { color: var(--c-soft); font-size: 15px; }
.contact__row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }

/* Варианты ответа выглядят как кнопки сайта: рамка 1.5px, скругление 12px */
.contact__options { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.contact__option {
  min-height: 48px; padding: 12px 16px; border: 1.5px solid var(--c-line); border-radius: 12px;
  background: transparent; color: inherit; font: 500 16px/1.25 var(--font); text-align: left; cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s, color 0.2s;
}
.contact__option:hover { border-color: #fff; }
.contact__option--on { background: #fff; border-color: #fff; color: var(--vi); font-weight: 600; }
.contact__options--big .contact__option { min-height: 64px; }

.contact__input {
  width: 100%; min-height: 48px; padding: 12px 14px; border: 1.5px solid var(--c-line); border-radius: 12px;
  background: transparent; color: #fff; font: 16px/1.45 var(--font); transition: border-color 0.2s;
}
.contact__input::placeholder { color: color-mix(in srgb, #fff 50%, transparent); }
.contact__input:hover { border-color: #fff; }
.contact__input:focus-visible { border-color: var(--am); }
.contact__input--area { min-height: 96px; max-height: 260px; field-sizing: content; resize: vertical; }
.contact__input[aria-invalid='true'] { border-color: var(--c-err); }
.contact__error { color: var(--c-err); font-size: 14px; }

.contact__send { display: flex; flex-wrap: wrap; gap: 10px; }
.contact__msg { margin: 0; font-size: 15px; }
.contact__msg--err { color: var(--c-err); }
.contact__msg--ok { color: var(--c-ok); }

.contact__nav { display: flex; align-items: center; gap: 16px; }
.contact__nav .btn { margin-left: auto; }
.contact__count { color: var(--c-soft); font-size: 15px; }
.contact__back {
  padding: 12px 0; border: 0; background: none; color: #fff; font: 600 16px var(--font);
  text-decoration: underline; text-underline-offset: 4px; cursor: pointer;
}

.contact__side { display: grid; gap: 36px; }
.contact__ticket { padding: 20px 22px; border-radius: 12px; background: color-mix(in srgb, #000 24%, var(--vi)); }
.contact__ticket-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 14px; color: var(--c-soft); font-size: 15px; }
.contact__copy { min-height: 36px; padding: 0 14px; font-size: 14px; }
.contact__copy--done { background: var(--am); border-color: var(--am); color: var(--amk); }
.contact__text { display: block; min-height: 8em; white-space: pre-wrap; font-size: 16px; line-height: 1.6; }

.contact__sub { margin-bottom: 14px; }
.contact__direct { margin: 0; padding: 0; list-style: none; border-top: 1.5px solid #fff; }
.contact__direct a {
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; padding: 16px 0;
  border-bottom: 1px solid var(--c-line); text-decoration: none; transition: color 0.2s;
}
.contact__direct a:hover { color: var(--am); }
.contact__direct span { color: var(--c-soft); }
.contact__dev { padding: 12px 14px; border-radius: 12px; background: var(--am); color: var(--amk); font-size: 14px; }

@media (max-width: 860px) { .contact__grid { grid-template-columns: 1fr; } }
@media (max-width: 520px) { .contact__row { grid-template-columns: 1fr; } }
</style>
