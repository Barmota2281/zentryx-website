<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useHead } from '@unhead/vue'
import HeroSection from '../components/HeroSection.vue'
import ServicesSection from '../components/ServicesSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import ContactSection from '../components/ContactSection.vue'
import NichesMarquee from '../components/NichesMarquee.vue'
import { LOCALE_PATH, SITE_URL, useLocale } from '../i18n'
import { CONTACTS, getChannels } from '../config/contacts.js'

const { t, lang } = useLocale()
const canonicalUrl = computed(() => `${SITE_URL}${LOCALE_PATH[lang.value]}`)

const jsonLd = computed(() => {
  const m = t.value.meta
  const channels = getChannels()
  const waDigits = CONTACTS.whatsapp.replace(/\D/g, '')
  const sameAs = channels.filter((c) => c.key === 'ig' || c.key === 'tg').map((c) => c.href)

  const org = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${SITE_URL}/#organization`,
    name: 'Zentryx',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.svg`,
    image: `${SITE_URL}/og-cover.png`,
    description: m.schema.orgDescription,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Almaty',
      addressCountry: 'KZ',
    },
    areaServed: m.schema.areaServed.map((name) => ({
      '@type': name === 'Казахстан' || name === 'Қазақстан' ? 'Country' : 'City',
      name,
    })),
    knowsLanguage: ['ru', 'kk'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: m.schema.serviceCatalogName,
      itemListElement: t.value.services.items.map((s) => {
        const priceDigits = s.price.replace(/\D/g, '')
        return {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: s.title,
            description: s.text,
          },
          ...(priceDigits
            ? {
                priceSpecification: {
                  '@type': 'PriceSpecification',
                  minPrice: Number(priceDigits),
                  priceCurrency: 'KZT',
                },
              }
            : {}),
        }
      }),
    },
  }

  if (CONTACTS.email.trim()) org.email = CONTACTS.email.trim()
  if (waDigits) org.telephone = `+${waDigits}`
  if (sameAs.length) org.sameAs = sameAs

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      org,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Zentryx',
        inLanguage: ['ru', 'kk'],
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl.value}#webpage`,
        url: canonicalUrl.value,
        name: m.title,
        description: m.description,
        inLanguage: lang.value,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/og-cover.png`,
          width: 1200,
          height: 630,
        },
      },
    ],
  })
})

useHead({
  htmlAttrs: { lang: () => lang.value },
  title: () => t.value.meta.title,
  meta: [
    { name: 'description', content: () => t.value.meta.description },
    { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
    { name: 'author', content: 'Zentryx' },
    { name: 'geo.region', content: 'KZ-75' },
    { name: 'geo.placename', content: 'Алматы, Казахстан' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Zentryx' },
    { property: 'og:url', content: () => canonicalUrl.value },
    { property: 'og:title', content: () => t.value.meta.title },
    { property: 'og:description', content: () => t.value.meta.ogDescription },
    { property: 'og:locale', content: () => t.value.meta.ogLocale },
    { property: 'og:locale:alternate', content: () => (lang.value === 'kk' ? 'ru_RU' : 'kk_KZ') },
    { property: 'og:image', content: `${SITE_URL}/og-cover.png` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:type', content: 'image/png' },
    { property: 'og:image:alt', content: () => t.value.meta.ogImageAlt },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: () => t.value.meta.title },
    { name: 'twitter:description', content: () => t.value.meta.ogDescription },
    { name: 'twitter:image', content: `${SITE_URL}/og-cover.png` },
  ],
  link: [
    { rel: 'canonical', href: () => canonicalUrl.value },
    { rel: 'alternate', hreflang: 'ru', href: `${SITE_URL}/` },
    { rel: 'alternate', hreflang: 'kk', href: `${SITE_URL}/kz` },
    { rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}/` },
  ],
  script: [
    {
      key: 'ld-json',
      type: 'application/ld+json',
      innerHTML: jsonLd,
    },
  ],
})

const mainRef = ref(null)
const curveScale = ref(1)
let rafId = null

function updateCurve() {
  rafId = null
  const el = mainRef.value
  if (!el) return
  const vh = window.innerHeight
  const bottom = el.getBoundingClientRect().bottom
  const progress = Math.min(1, Math.max(0, (vh - bottom) / vh))
  curveScale.value = 1 - progress
}

function onScroll() {
  if (rafId === null) rafId = window.requestAnimationFrame(updateCurve)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    curveScale.value = 0
    return
  }
  updateCurve()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (rafId !== null) window.cancelAnimationFrame(rafId)
})
</script>

<template>
  <main id="main" ref="mainRef" class="page-main" tabindex="-1">
    <HeroSection />
    <ProjectsSection />
    <NichesMarquee />
    <ServicesSection />
    <ContactSection />

    <div
        class="main-curve"
        :style="{ transform: `scaleY(${curveScale})` }"
        aria-hidden="true"
    >
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,0 L1440,0 Q720,120 0,0 Z" />
      </svg>
    </div>
  </main>
</template>

<style scoped>
.page-main {
  position: relative;
  z-index: 2;
  background: var(--bg);
}

.main-curve {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  padding-bottom: 80px;
  overflow: hidden;
  transform-origin: top center;
  pointer-events: none;
  will-change: transform;
}

.main-curve svg {
  display: block;
  width: 100%;
  height: clamp(48px, 10vw, 120px);
  fill: var(--vi);
  filter: drop-shadow(0 20px 28px rgb(0 0 0 / 0.45));
}
</style>