<script setup>
import CompetenciesSection from '../components/home/CompetenciesSection.vue';
import ContactSection from '../components/home/ContactSection.vue';
import FaqSection from '../components/home/FaqSection.vue';
import HeroSection from '../components/home/HeroSection.vue';
import ProcessSection from '../components/home/ProcessSection.vue';
import ProjectsSection from '../components/home/ProjectsSection.vue';
import SiteFooter from '../components/home/SiteFooter.vue';
import SiteHeader from '../components/home/SiteHeader.vue';
import TestimonialsSection from '../components/home/TestimonialsSection.vue';
</script>

<template>
  <div class="page">
    <SiteHeader />

    <main>
      <HeroSection />
      <CompetenciesSection />
      <ProjectsSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </main>

    <SiteFooter />
  </div>
</template>