<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import FeatureTabs from './components/FeatureTabs.vue'
import OwnerSection from './components/OwnerSection.vue'
import DeliverySection from './components/DeliverySection.vue'
import KitchenSection from './components/KitchenSection.vue'
import TrustSection from './components/TrustSection.vue'
import PricingSection from './components/PricingSection.vue'
import SummaryFaq from './components/SummaryFaq.vue'
import FinalCta from './components/FinalCta.vue'
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <FeatureTabs />
    <OwnerSection />
    <DeliverySection />
    <KitchenSection />
    <TrustSection />
    <PricingSection />
    <SummaryFaq />
    <FinalCta />
  </main>
</template>
