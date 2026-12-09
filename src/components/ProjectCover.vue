<script setup>
// Схемы интерфейсов вместо скриншотов. Когда появятся реальные скриншоты,
// замените этот компонент на <img> с width/height и srcset (WebP 600/1200 px).
import { useInView } from '../composables/useInView'

defineProps({ id: { type: String, required: true } })
const { el, inView } = useInView()
</script>

<template>
  <div ref="el" class="live" :class="{ 'is-live': inView }">
  <svg v-if="id === 'gym'" viewBox="0 0 480 290" aria-hidden="true">
    <rect width="480" height="290" fill="#1C1433" />
    <rect x="20" y="20" width="440" height="250" rx="10" fill="#fff" />
    <rect x="20" y="20" width="96" height="250" rx="10" fill="#2A1F4A" />
    <rect x="106" y="20" width="10" height="250" fill="#2A1F4A" />
    <g fill="#6E5AA8">
      <rect x="36" y="44" width="56" height="8" rx="4" /><rect x="36" y="70" width="44" height="8" rx="4" />
      <rect x="36" y="96" width="52" height="8" rx="4" /><rect x="36" y="122" width="38" height="8" rx="4" />
    </g>
    <rect x="32" y="40" width="64" height="16" rx="5" fill="#FFC23D" opacity=".3" />
    <rect x="132" y="38" width="200" height="28" rx="7" fill="#F3EFFD" />
    <g v-for="i in 4" :key="i" :transform="`translate(0 ${(i - 1) * 40})`">
      <g class="gym-row" :style="{ '--i': i }">
      <rect x="132" y="80" width="200" height="30" rx="6" fill="#FAF8FF" stroke="#EEE8FC" />
      <circle cx="150" cy="95" r="8" fill="#D9CCFA" />
      <rect x="164" y="88" width="80" height="6" rx="3" fill="#B7A8E6" />
      <rect x="164" y="99" width="50" height="5" rx="2" fill="#DDD3F7" />
      <rect x="290" y="89" width="34" height="11" rx="5" :class="{ 'gym-pay': i === 3 }" :fill="i === 3 ? '#FFC23D' : '#5FD49A'" />
      </g>
    </g>
    <rect x="346" y="38" width="100" height="130" rx="8" fill="#1C1433" />
    <circle cx="396" cy="90" r="20" fill="#5B4B8A" />
    <path d="M364 158c4-24 60-24 64 0z" fill="#5B4B8A" />
    <path d="M362 58v-8h10M420 50h10v8M362 140v8h10M420 148h10v-8" stroke="#FFC23D" stroke-width="3" fill="none" />
    <rect class="gym-scan" x="352" y="44" width="88" height="3" rx="1.5" fill="#FFC23D" />
    <g class="gym-ok"><circle cx="396" cy="90" r="14" fill="#5FD49A" /><path d="M389 90l5 5 9-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" /></g>
    <rect x="346" y="180" width="100" height="30" rx="7" fill="#4B1FA0" />
    <rect x="346" y="220" width="100" height="30" rx="7" fill="#F3EFFD" />
    <rect x="358" y="229" width="22" height="12" rx="2" fill="#8D74D8" />
  </svg>

  <svg v-else-if="id === 'ozone'" viewBox="0 0 480 290" aria-hidden="true">
    <rect width="480" height="290" fill="#DFF5FB" />
    <rect x="20" y="20" width="440" height="270" rx="10" fill="#fff" />
    <rect x="20" y="20" width="440" height="30" rx="10" fill="#F2FAFC" />
    <rect x="20" y="40" width="440" height="10" fill="#F2FAFC" />
    <rect x="40" y="31" width="50" height="8" rx="4" fill="#165B73" />
    <g fill="#9CC8D5"><rect x="300" y="31" width="34" height="8" rx="4" /><rect x="344" y="31" width="34" height="8" rx="4" /></g>
    <rect x="390" y="27" width="54" height="16" rx="8" fill="#13A3C8" />
    <rect x="44" y="76" width="190" height="16" rx="5" fill="#165B73" />
    <rect x="44" y="100" width="150" height="16" rx="5" fill="#165B73" />
    <rect x="44" y="128" width="170" height="7" rx="3" fill="#8AB8C6" />
    <rect x="44" y="142" width="130" height="7" rx="3" fill="#8AB8C6" />
    <rect x="44" y="166" width="96" height="30" rx="8" fill="#13A3C8" />
    <rect x="150" y="166" width="80" height="30" rx="8" fill="none" stroke="#13A3C8" stroke-width="2" />
    <circle class="oz-blob" style="--d: 0s" cx="330" cy="120" r="42" fill="#7FD3EA" /><circle class="oz-blob" style="--d: -1.5s" cx="290" cy="160" r="24" fill="#A6E2F2" /><circle class="oz-blob" style="--d: -3s" cx="372" cy="170" r="18" fill="#BCE9F5" />
    <rect x="260" y="204" width="180" height="70" rx="10" fill="#F4F2FA" />
    <rect x="276" y="218" width="70" height="7" rx="3" fill="#9C96B3" />
    <rect x="276" y="238" width="148" height="6" rx="3" fill="#DDD7EC" />
    <rect class="oz-fill" x="276" y="238" width="96" height="6" rx="3" fill="#13A3C8" />
    <circle class="oz-knob" cx="372" cy="241" r="8" fill="#fff" stroke="#13A3C8" stroke-width="3" />
    <rect x="276" y="254" width="60" height="10" rx="3" fill="#165B73" />
    <g fill="#E6F6FA"><rect x="44" y="214" width="60" height="56" rx="8" /><rect x="114" y="214" width="60" height="56" rx="8" /><rect x="184" y="214" width="60" height="56" rx="8" /></g>
  </svg>

  <svg v-else viewBox="0 0 480 290" aria-hidden="true">
    <rect width="480" height="290" fill="#FFF4D6" />
    <rect x="20" y="20" width="360" height="250" rx="10" fill="#fff" />
    <rect x="20" y="20" width="360" height="34" rx="10" fill="#17132A" />
    <rect x="20" y="44" width="360" height="10" fill="#17132A" />
    <rect x="36" y="32" width="44" height="10" rx="4" fill="#FFC23D" />
    <g fill="#6E6890"><rect x="190" y="33" width="36" height="8" rx="4" /><rect x="234" y="33" width="36" height="8" rx="4" /><rect x="278" y="33" width="36" height="8" rx="4" /><rect x="322" y="33" width="40" height="8" rx="4" /></g>
    <rect x="40" y="74" width="180" height="14" rx="5" fill="#17132A" />
    <rect x="40" y="96" width="140" height="14" rx="5" fill="#17132A" />
    <rect class="cf-btn" x="40" y="122" width="96" height="26" rx="7" fill="#FFC23D" />
    <rect x="244" y="70" width="116" height="80" rx="10" fill="#FFE9A8" />
    <g fill="#F4F2FA" stroke="#E6E1F3"><rect x="40" y="168" width="100" height="84" rx="8" /><rect x="150" y="168" width="100" height="84" rx="8" /><rect x="260" y="168" width="100" height="84" rx="8" /></g>
    <g fill="#C9C2DD"><rect x="52" y="182" width="50" height="8" rx="4" /><rect x="162" y="182" width="60" height="8" rx="4" /><rect x="272" y="182" width="44" height="8" rx="4" /></g>
    <rect x="350" y="96" width="112" height="190" rx="18" fill="#17132A" />
    <rect x="358" y="104" width="96" height="174" rx="12" fill="#fff" />
    <rect x="358" y="104" width="96" height="26" rx="12" fill="#17132A" />
    <rect x="358" y="120" width="96" height="10" fill="#17132A" />
    <rect x="366" y="112" width="26" height="8" rx="3" fill="#FFC23D" />
    <rect x="368" y="144" width="70" height="9" rx="4" fill="#17132A" />
    <rect x="368" y="160" width="54" height="9" rx="4" fill="#17132A" />
    <g fill="#F4F2FA"><rect class="cf-pick" style="--i: 0" x="368" y="180" width="76" height="26" rx="6" /><rect class="cf-pick" style="--i: 1" x="368" y="212" width="76" height="26" rx="6" /><rect class="cf-pick" style="--i: 2" x="368" y="244" width="76" height="26" rx="6" /></g>
  </svg>
  </div>
</template>

<style scoped>
svg { display: block; width: 100%; height: auto; }

/* Обложки «работают», пока видны на экране. Без .is-live остаётся статичная схема. */
.gym-ok, .oz-blob, .oz-fill, .cf-btn { transform-box: fill-box; transform-origin: center; }
.oz-fill { transform-origin: left center; }

.is-live .gym-row { animation: gym-row 8s ease-out infinite; animation-delay: calc(var(--i) * 0.2s); }
.is-live .gym-pay { animation: gym-pay 8s linear infinite; }
.is-live .gym-scan { animation: gym-scan 8s ease-in-out infinite; }
.is-live .gym-ok { animation: gym-ok 8s ease-out infinite; }
.gym-ok { opacity: 0; }
@keyframes gym-row { 0% { opacity: 0; transform: translateX(-14px); } 8%, 90% { opacity: 1; transform: none; } 98%, 100% { opacity: 0; } }
@keyframes gym-pay { 0%, 52% { fill: #FFC23D; } 60%, 92% { fill: #5FD49A; } 100% { fill: #FFC23D; } }
@keyframes gym-scan { 0%, 28% { opacity: 0; transform: none; } 32% { opacity: 1; } 56% { opacity: 1; transform: translateY(112px); } 60%, 100% { opacity: 0; transform: translateY(112px); } }
@keyframes gym-ok { 0%, 58% { opacity: 0; transform: scale(0.4); } 64% { opacity: 1; transform: scale(1.12); } 68%, 90% { opacity: 1; transform: scale(1); } 96%, 100% { opacity: 0; } }

.is-live .oz-blob { animation: oz-blob 5s ease-in-out infinite alternate; animation-delay: var(--d); }
.is-live .oz-fill { animation: oz-fill 4s ease-in-out infinite alternate; }
.is-live .oz-knob { animation: oz-knob 4s ease-in-out infinite alternate; }
@keyframes oz-blob { to { transform: translate(8px, -10px) scale(1.08); } }
@keyframes oz-fill { from { transform: scaleX(0.4); } to { transform: scaleX(1.5); } }
@keyframes oz-knob { from { transform: translateX(-58px); } to { transform: translateX(48px); } }

.is-live .cf-pick { animation: cf-pick 6s ease-in-out infinite; animation-delay: calc(var(--i) * 2s); }
.is-live .cf-btn { animation: cf-btn 3s ease-in-out infinite; }
@keyframes cf-pick { 0%, 50%, 100% { fill: #F4F2FA; } 12%, 36% { fill: #FFE9A8; } }
@keyframes cf-btn { 0%, 60%, 100% { transform: scale(1); } 70% { transform: scale(0.94); } 80% { transform: scale(1.04); } }
</style>
