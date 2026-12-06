<script setup>
// Схемы интерфейсов вместо скриншотов. Когда появятся реальные скриншоты,
// замените этот компонент на <img> с width/height и srcset (WebP 600/1200 px).
defineProps({ id: { type: String, required: true } })
</script>

<template>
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
      <rect x="132" y="80" width="200" height="30" rx="6" fill="#FAF8FF" stroke="#EEE8FC" />
      <circle cx="150" cy="95" r="8" fill="#D9CCFA" />
      <rect x="164" y="88" width="80" height="6" rx="3" fill="#B7A8E6" />
      <rect x="164" y="99" width="50" height="5" rx="2" fill="#DDD3F7" />
      <rect x="290" y="89" width="34" height="11" rx="5" :fill="i === 3 ? '#FFC23D' : '#5FD49A'" />
    </g>
    <rect x="346" y="38" width="100" height="130" rx="8" fill="#1C1433" />
    <circle cx="396" cy="90" r="20" fill="#5B4B8A" />
    <path d="M364 158c4-24 60-24 64 0z" fill="#5B4B8A" />
    <path d="M362 58v-8h10M420 50h10v8M362 140v8h10M420 148h10v-8" stroke="#FFC23D" stroke-width="3" fill="none" />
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
    <circle cx="330" cy="120" r="42" fill="#7FD3EA" /><circle cx="290" cy="160" r="24" fill="#A6E2F2" /><circle cx="372" cy="170" r="18" fill="#BCE9F5" />
    <rect x="260" y="204" width="180" height="70" rx="10" fill="#F4F2FA" />
    <rect x="276" y="218" width="70" height="7" rx="3" fill="#9C96B3" />
    <rect x="276" y="238" width="148" height="6" rx="3" fill="#DDD7EC" />
    <rect x="276" y="238" width="96" height="6" rx="3" fill="#13A3C8" />
    <circle cx="372" cy="241" r="8" fill="#fff" stroke="#13A3C8" stroke-width="3" />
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
    <rect x="40" y="122" width="96" height="26" rx="7" fill="#FFC23D" />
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
    <g fill="#F4F2FA"><rect x="368" y="180" width="76" height="26" rx="6" /><rect x="368" y="212" width="76" height="26" rx="6" /><rect x="368" y="244" width="76" height="26" rx="6" /></g>
  </svg>
</template>

<style scoped>
svg { display: block; width: 100%; height: auto; }
</style>
