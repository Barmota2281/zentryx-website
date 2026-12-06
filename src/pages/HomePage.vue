<script setup>
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import HeroSection from '../components/HeroSection.vue'
import ServicesSection from '../components/ServicesSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import ProcessSection from '../components/ProcessSection.vue'
import ReviewsSection from '../components/ReviewsSection.vue'
import FaqSection from '../components/FaqSection.vue'
import ContactSection from '../components/ContactSection.vue'
import { useLocale, LOCALE_PATH, SITE_URL } from '../i18n'

const { t, lang } = useLocale()
const url = computed(() => SITE_URL + (lang.value === 'kk' ? LOCALE_PATH.kk : '/'))
const ogImage = `${SITE_URL}/og-cover.png`

// Структурированные данные: компания, услуги с ценами, FAQ — на языке страницы
const jsonLd = computed(() =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': `${SITE_URL}/#org`,
        name: 'Zentryx',
        url: url.value,
        image: ogImage,
        description: t.value.meta.description,
        areaServed: 'KZ',
        knowsLanguage: ['ru', 'kk'],
        makesOffer: t.value.services.items.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.text },
          priceSpecification: {
            '@type': 'PriceSpecification',
            minPrice: Number(s.price.replace(/\D/g, '')),
            priceCurrency: 'KZT',
          },
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: t.value.faq.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }),
)

useHead({
  htmlAttrs: { lang },
  title: () => t.value.meta.title,
  meta: [
    { name: 'description', content: () => t.value.meta.description },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Zentryx' },
    { property: 'og:url', content: url },
    { property: 'og:title', content: () => t.value.meta.title },
    { property: 'og:description', content: () => t.value.meta.ogDescription },
    { property: 'og:image', content: ogImage },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:locale', content: () => t.value.meta.ogLocale },
    { name: 'twitter:card', content: 'summary_large_image' },
  ],
  link: [
    { rel: 'canonical', href: url },
    { rel: 'alternate', hreflang: 'ru', href: `${SITE_URL}/` },
    { rel: 'alternate', hreflang: 'kk', href: `${SITE_URL}${LOCALE_PATH.kk}` },
    { rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}/` },
  ],
  script: [{ type: 'application/ld+json', innerHTML: jsonLd }],
})
</script>

<template>
  <main id="main" tabindex="-1">
    <HeroSection />
    <ServicesSection />
    <ProjectsSection />
    <ProcessSection />
    <ReviewsSection />
    <FaqSection />
    <ContactSection />
  </main>
</template>
