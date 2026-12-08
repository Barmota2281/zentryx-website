<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import { useLocale } from '../i18n'
import { getChannels } from '../config/contacts'
import { brief, restoreDraft, saveDraft } from '../composables/useBrief'

const { t } = useLocale()
const channels = getChannels()
const sendChannels = channels.filter((c) => c.key !== 'ig')
const hasChannel = (key) => channels.some((c) => c.key === key)

const status = reactive({ text: '', kind: '' })
const invalid = reactive({ name: false, contact: false, task: false })
const fields = { name: ref(null), contact: ref(null), task: ref(null) }
const previewEl = ref(null)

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
watch(t, () => { status.text = '' })

onMounted(restoreDraft)
</script>

<template>
  <section class="band" id="contact" aria-labelledby="h-ct">
    <div class="wrap">
      <h2 id="h-ct">{{ t.contact.title }}</h2>
      <p class="lead">{{ t.contact.lead }}</p>
      <div class="grid">
        <form novalidate @submit.prevent>
          <label class="fl">
            <span>{{ t.contact.fields.name }}</span>
            <input :ref="fields.name" v-model="brief.name" name="name" autocomplete="name" required :aria-invalid="invalid.name" />
          </label>
          <label class="fl">
            <span>{{ t.contact.fields.contact }}</span>
            <input :ref="fields.contact" v-model="brief.contact" name="contact" autocomplete="tel" required :placeholder="t.contact.fields.contactPh" :aria-invalid="invalid.contact" />
          </label>
          <label class="fl">
            <span>{{ t.contact.fields.dir }}</span>
            <select v-model="brief.dir" name="dir">
              <option v-for="d in directions" :key="d.id" :value="d.id">{{ d.label }}</option>
            </select>
          </label>
          <label class="fl">
            <span>{{ t.contact.fields.budget }}</span>
            <select v-model.number="brief.budget" name="budget">
              <option v-for="(b, i) in t.contact.budgets" :key="i" :value="i">{{ b }}</option>
            </select>
          </label>
          <label class="fl full">
            <span>{{ t.contact.fields.task }}</span>
            <textarea id="f-task" :ref="fields.task" v-model="brief.task" name="task" required :placeholder="t.contact.fields.taskPh" :aria-invalid="invalid.task"></textarea>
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
            >{{ t.contact.send[c.key] }}</a>
            <button :class="['btn', sendChannels.length ? 'btn-ghost' : 'btn-am']" type="button" @click="onCopy">{{ t.contact.send.copy }}</button>
          </div>
          <p :class="['msg', status.kind]" role="status" aria-live="polite">{{ status.text }}</p>
        </form>

        <div class="side">
          <div class="prev">
            <h3>{{ t.contact.preview }}</h3>
            <output ref="previewEl">{{ isFilled ? message : t.contact.msg.empty }}</output>
          </div>
          <div v-if="channels.length">
            <h3 class="sub">{{ t.contact.direct }}</h3>
            <ul class="direct">
              <li v-for="c in channels" :key="c.key">
                <a :href="c.href" :target="c.key === 'em' ? undefined : '_blank'" :rel="c.key === 'em' ? undefined : 'noopener'">
                  <b>{{ c.name }}</b><span>{{ c.value }}</span>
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
#contact { background: var(--vi); color: #fff; }
.lead { color: #dcd0ff; }
.grid { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 32px 48px; margin-top: 36px; align-items: start; }
form { background: var(--panel); color: var(--ink); border-radius: 20px; padding: clamp(20px, 3vw, 32px); display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.fl { display: grid; gap: 6px; font-weight: 600; font-size: 15px; }
.full { grid-column: 1 / -1; }
input, select, textarea { font: 16px/1.4 var(--font); color: var(--ink); background: var(--bg); border: 1.5px solid var(--line); border-radius: 10px; padding: 12px 14px; min-height: 48px; width: 100%; }
textarea { min-height: 120px; resize: vertical; }
input:focus, select:focus, textarea:focus { outline: none; border-color: var(--vi2); box-shadow: 0 0 0 3px color-mix(in srgb, var(--vi2) 25%, transparent); }
[aria-invalid='true'] { border-color: var(--err); }
.send { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 10px; }
.send .btn-ghost { color: var(--vi2); }
.msg { grid-column: 1 / -1; font-size: 15px; min-height: 1.6em; }
.msg.err { color: var(--err); }
.msg.ok { color: var(--ok); }
.side { display: grid; gap: 24px; }
.prev { background: rgb(255 255 255 / 0.08); border: 1px solid rgb(255 255 255 / 0.18); border-radius: 16px; padding: 18px; }
.prev h3, .sub { font: 600 15px var(--font); color: #dcd0ff; margin-bottom: 8px; }
output { display: block; white-space: pre-wrap; font-size: 15px; color: #f4f0ff; min-height: 6em; user-select: all; }
.direct { list-style: none; padding: 0; margin: 0; display: grid; gap: 10px; }
.direct a { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; padding: 14px 16px; min-height: 52px; border-radius: 12px; background: rgb(255 255 255 / 0.1); text-decoration: none; }
.direct a:hover { background: rgb(255 255 255 / 0.18); }
.direct span { color: #dcd0ff; }
.dev { background: var(--am); color: var(--amk); border-radius: 12px; padding: 12px 14px; font-size: 14px; }
@media (max-width: 860px) { .grid { grid-template-columns: 1fr; } }
@media (max-width: 520px) { form { grid-template-columns: 1fr; } }
</style>
