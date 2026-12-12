<script setup>
import { useInView } from '../composables/useInView'
import { usePointerParallax } from '../composables/usePointerParallax'
import LeadToast from './LeadToast.vue'

defineProps({ label: { type: String, required: true } })

const { el: art, inView } = useInView(0.2)
usePointerParallax(art, inView) // сцена слегка следует за курсором; уберите строку, чтобы отключить
</script>

<!-- Три продукта команды в одной сцене: десктоп-система, лендинг на телефоне и low-poly кристалл (3D). -->
<template>
  <div ref="art" class="art" role="img" :aria-label="label">
    <svg class="scene" viewBox="0 0 600 430" aria-hidden="true">
      <rect x="0" y="40" width="440" height="300" rx="14" fill="#fff" />
      <rect x="0" y="40" width="440" height="34" rx="14" fill="#E9E3FA" />
      <rect x="0" y="60" width="440" height="14" fill="#E9E3FA" />
      <circle cx="20" cy="57" r="5" fill="#FF7A6B" /><circle cx="38" cy="57" r="5" fill="#FFC23D" /><circle cx="56" cy="57" r="5" fill="#5FD49A" />
      <rect x="0" y="74" width="92" height="266" fill="#F3EFFD" />
      <g fill="#C9BCF2">
        <rect x="16" y="94" width="60" height="9" rx="4" /><rect x="16" y="118" width="48" height="9" rx="4" />
        <rect x="16" y="142" width="56" height="9" rx="4" /><rect x="16" y="166" width="40" height="9" rx="4" />
      </g>
      <rect x="16" y="90" width="64" height="17" rx="5" fill="#4B1FA0" opacity=".15" />
      <rect x="108" y="92" width="190" height="30" rx="8" fill="#F3EFFD" stroke="#DDD3F7" />
      <circle cx="126" cy="107" r="6" fill="none" stroke="#8D74D8" stroke-width="2" />
      <g v-for="i in 4" :key="i" :transform="`translate(0 ${(i - 1) * 44})`">
        <rect x="108" y="138" width="190" height="34" rx="8" fill="#FAF8FF" stroke="#EEE8FC" />
        <circle cx="128" cy="155" r="9" fill="#D9CCFA" />
        <rect x="144" y="148" width="80" height="7" rx="3" fill="#B7A8E6" />
        <rect x="144" y="160" width="54" height="6" rx="3" fill="#DDD3F7" />
        <rect x="248" y="149" width="40" height="12" rx="6" :fill="i === 3 ? '#FFC23D' : '#5FD49A'" />
      </g>
      <rect x="314" y="92" width="110" height="140" rx="10" fill="#1C1433" />
      <circle cx="369" cy="148" r="22" fill="#5B4B8A" />
      <path d="M335 222c4-26 64-26 68 0z" fill="#5B4B8A" />
      <path d="M336 112v-8h10M402 104h10v8M336 186v8h10M402 194h10v-8" stroke="#FFC23D" stroke-width="3" fill="none" />
      <rect x="314" y="244" width="110" height="34" rx="8" fill="#4B1FA0" />
      <rect x="334" y="257" width="70" height="8" rx="4" fill="#fff" opacity=".8" />
      <rect x="314" y="288" width="110" height="34" rx="8" fill="#F3EFFD" stroke="#DDD3F7" />
      <rect x="330" y="299" width="26" height="12" rx="2" fill="#8D74D8" />
      <rect x="364" y="301" width="44" height="8" rx="4" fill="#C9BCF2" />
      <rect x="410" y="150" width="166" height="280" rx="26" fill="#17132A" />
      <rect x="420" y="160" width="146" height="260" rx="18" fill="#fff" />
      <rect x="420" y="160" width="146" height="120" rx="18" fill="#DFF5FB" />
      <rect x="420" y="250" width="146" height="30" fill="#DFF5FB" />
      <circle cx="530" cy="212" r="20" fill="#7FD3EA" /><circle cx="508" cy="236" r="12" fill="#A6E2F2" /><circle cx="548" cy="244" r="9" fill="#BCE9F5" />
      <rect x="434" y="186" width="64" height="9" rx="4" fill="#165B73" />
      <rect x="434" y="201" width="50" height="9" rx="4" fill="#165B73" />
      <rect x="434" y="220" width="56" height="6" rx="3" fill="#6AA8BB" />
      <rect x="434" y="296" width="118" height="54" rx="10" fill="#F4F2FA" />
      <rect x="446" y="308" width="54" height="7" rx="3" fill="#9C96B3" />
      <rect x="446" y="326" width="94" height="5" rx="3" fill="#DDD7EC" />
      <rect x="446" y="326" width="58" height="5" rx="3" fill="#13A3C8" />
      <circle cx="504" cy="328" r="7" fill="#fff" stroke="#13A3C8" stroke-width="3" />
      <rect x="434" y="362" width="118" height="38" rx="10" fill="#13A3C8" />
      <rect x="462" y="378" width="62" height="7" rx="3" fill="#fff" />
    </svg>
    <svg class="gem" viewBox="0 0 120 130" aria-hidden="true">
      <polygon points="60,0 18,38 60,48" fill="#C4B1FF" />
      <polygon points="60,0 102,38 60,48" fill="#9B7BFF" />
      <polygon points="18,38 60,48 34,96" fill="#7C53F2" />
      <polygon points="102,38 60,48 86,96" fill="#5A2FD0" />
      <polygon points="60,48 34,96 60,130 86,96" fill="#3D1A9E" />
      <polygon points="18,38 34,96 60,130" fill="#6A3FE6" />
      <polygon points="102,38 86,96 60,130" fill="#2E1478" />
      <polygon points="60,0 74,30 60,48 46,30" fill="#FFC23D" opacity=".9" />
    </svg>
    <LeadToast :active="inView" />
  </div>
</template>

<style scoped>
.art { position: relative; align-self: end; margin-bottom: -56px; }
.scene { width: 100%; height: auto; display: block; filter: drop-shadow(0 30px 40px rgb(10 4 30 / 0.45)); }
.gem {
  position: absolute; right: 1%; top: -8%; width: 22%; height: auto;
  filter: drop-shadow(0 14px 18px rgb(10 4 30 / 0.35));
  animation: float 6s ease-in-out infinite;
}
.scene { translate: calc(var(--px, 0) * -10px) calc(var(--py, 0) * -6px); transition: translate 0.35s ease-out; }
.gem { translate: calc(var(--px, 0) * 16px) calc(var(--py, 0) * 10px); transition: translate 0.35s ease-out; }
@keyframes float { 50% { transform: translateY(-10px) rotate(4deg); } }
@media (max-width: 860px) { .art { margin: 0 0 -40px; max-width: 560px; } }
</style>
