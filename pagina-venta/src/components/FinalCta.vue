<script setup lang="ts">
import { fotos } from '../fotos'
</script>

<template>
  <section id="demo" class="pb-16">
    <div class="wrap">
      <div class="grid items-center gap-8 overflow-hidden rounded-[36px] bg-guayaba p-8 text-white sm:p-12 lg:grid-cols-[1.3fr_1fr]">
        <div class="min-w-0">
          <h2 class="text-[clamp(2rem,4.6vw,3.4rem)] font-extrabold leading-[1.02]">Entra a la demo y toma tu primer pedido en 2 minutos.</h2>
          <p class="mt-4 max-w-[32rem] text-lg text-white/85">Un restaurante de prueba con mesas, carta y cocina listas. Sin registrarte y sin tarjeta.</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a href="#" class="rounded-full bg-ink px-7 py-4 font-bold text-white transition hover:bg-ink-soft">Abrir la demo →</a>
            <a href="#" class="rounded-full bg-white px-7 py-4 font-bold text-ink transition hover:bg-paper">Hablar por WhatsApp</a>
          </div>
        </div>
        <figure class="overflow-hidden rounded-3xl ring-4 ring-white/40">
          <img :src="fotos.equipo" alt="Equipo de un café pequeño detrás del mostrador" class="aspect-[3/2] h-full w-full object-cover" />
        </figure>
      </div>
    </div>
  </section>

  <footer class="border-t border-line">
    <div class="wrap flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
      <p><b class="font-display text-ink">Sazón</b> · un producto de devcore-solutions-sc · Hecho en Colombia</p>
      <p>Fotos: Pablo Merchán Montes, Allan González, Carlos Daniel, Mirtha Rodríguez Rojas, Israel Torres, Alexander Bücker, Peter Muniz y Jonathan Zaragoza (Unsplash y Pexels) · Términos · Privacidad</p>
    </div>
  </footer>
</template>
