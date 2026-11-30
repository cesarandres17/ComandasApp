<script setup lang="ts">
import Person from './Person.vue'
import { fotos } from '../fotos'
const columnas = [
  { t: 'Nuevas', cls: 'bg-cielo', items: [
    { n: '#221', o: 'Mesa 10', min: 2, l: ['2 × Bandeja paisa', '1 × Sopa del día', '  sin cilantro'] },
  ] },
  { t: 'En preparación', cls: 'bg-[#d97a1e]', items: [
    { n: '#219', o: 'Mesa 3', min: 9, l: ['1 × Churrasco 3/4', '2 × Jugo de lulo'] },
    { n: '#220', o: 'Domicilio', min: 14, l: ['3 × Pechuga a la plancha', '3 × Patacón'], late: true },
  ] },
  { t: 'Listas', cls: 'bg-hoja', items: [
    { n: '#217', o: 'Para llevar', min: 11, l: ['1 × Ajiaco', '1 × Aguapanela'] },
  ] },
]
</script>

<template>
  <section id="cocina" class="py-20 md:py-28">
    <div class="wrap">
      <div class="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div class="min-w-0">
          <p class="eyebrow text-guayaba">Para la cocina</p>
          <h2 class="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.03]">El pedido llega a la cocina antes que el mesero.</h2>
          <p class="mt-5 max-w-[36rem] text-lg leading-relaxed text-muted">Sin papelitos que se pierden ni gritos por la ventanilla. Cada comanda aparece en la pantalla de cocina con su mesa, sus notas y el tiempo que lleva esperando.</p>
          <div class="mt-8 grid gap-5 sm:grid-cols-3">
            <div><p class="font-display text-lg font-bold">Mesa o domicilio</p><p class="mt-1 text-[15px] text-muted">Cada comanda dice de dónde viene y quién la tomó.</p></div>
            <div><p class="font-display text-lg font-bold">Semáforo de tiempos</p><p class="mt-1 text-[15px] text-muted">Las que llevan mucho esperando se ponen en rojo.</p></div>
            <div><p class="font-display text-lg font-bold">Aviso con sonido</p><p class="mt-1 text-[15px] text-muted">Suena cuando entra un pedido nuevo. También imprime si quieres.</p></div>
          </div>
        </div>
        <!-- chef -->
        <figure class="relative mx-auto w-full max-w-[340px]">
          <div class="overflow-hidden rounded-[32px] shadow-xl">
            <Person class="aspect-[4/5]" :photo="fotos.chef" pos="center 30%" alt="Chef sonriente en la cocina del restaurante" />
          </div>
          <figcaption class="absolute -left-4 bottom-8 rounded-2xl bg-card px-4 py-3 shadow-xl">
            <p class="text-xs text-muted">Chef</p>
            <p class="font-display font-bold">“Ya no se me pierde ni una comanda.”</p>
            <p class="text-[10px] text-muted">Texto de ejemplo</p>
          </figcaption>
        </figure>
      </div>

      <div class="mt-14 overflow-x-auto rounded-[28px] bg-[#13202a] p-4 sm:p-6">
        <div class="grid min-w-[720px] grid-cols-3 gap-4">
          <div v-for="c in columnas" :key="c.t" class="rounded-2xl bg-[#1b2a35]">
            <div class="flex items-center justify-between rounded-t-2xl px-4 py-3 text-sm font-bold uppercase tracking-wide text-white" :class="c.cls">
              {{ c.t }}<span class="rounded-full bg-black/20 px-2 text-xs">{{ c.items.length }}</span>
            </div>
            <div class="space-y-3 p-3">
              <div v-for="it in c.items" :key="it.n" class="rounded-xl bg-[#22333f] p-3.5 text-white">
                <div class="flex items-center justify-between">
                  <span class="font-display text-xl font-extrabold">{{ it.n }}</span>
                  <span class="tnum rounded-md px-2 py-0.5 text-xs font-bold" :class="it.late ? 'bg-guayaba text-white' : 'bg-white/10 text-mango'">{{ it.min }} min</span>
                </div>
                <p class="mt-0.5 text-xs text-white/60">{{ it.o }}</p>
                <ul class="mt-2 space-y-0.5 font-mono text-[13px]">
                  <li v-for="l in it.l" :key="l" :class="l.startsWith('  ') ? 'text-white/50 italic' : ''">{{ l }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
