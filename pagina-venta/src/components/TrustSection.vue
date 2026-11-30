<script setup lang="ts">
const equipo = [
  { n: 'Santiago Ocampo', skin: '#d39a72', hair: 'short' as const, hairColor: '#2b1d16', shirt: '#3f7cc9', bg: '#dbe8f7' },
  { n: 'César Toro', skin: '#b9774f', hair: 'short' as const, hairColor: '#1f140e', shirt: '#2f8f6b', bg: '#e2f2ea' },
  { n: 'César Ramírez', skin: '#c98a62', hair: 'curly' as const, hairColor: '#3a2418', shirt: '#e8553e', bg: '#fdf0d3' },
]
</script>

<template>
  <section class="py-20 md:py-28">
    <div class="wrap grid items-center gap-12 lg:grid-cols-[1fr_1fr]">
      <div class="min-w-0">
        <p class="eyebrow text-guayaba">Gente de verdad detrás</p>
        <h2 class="mt-3 text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.03]">No te dejamos solo con un manual.</h2>
        <p class="mt-5 max-w-[34rem] text-lg leading-relaxed text-muted">
          Somos un equipo colombiano. Te ayudamos a subir tu carta, configurar tus mesas y enseñarle a tu equipo el primer día. Si algo falla un sábado a las 8 de la noche, nos escribes por WhatsApp y te contesta una persona.
        </p>
        <div class="mt-8 grid max-w-[30rem] grid-cols-3 gap-4">
          <div><p class="tnum font-display text-3xl font-extrabold">1 día</p><p class="text-sm text-muted">para dejarte funcionando</p></div>
          <div><p class="tnum font-display text-3xl font-extrabold">7 días</p><p class="text-sm text-muted">a la semana de soporte</p></div>
          <div><p class="tnum font-display text-3xl font-extrabold">0</p><p class="text-sm text-muted">equipos que comprar</p></div>
        </div>
        <p class="mt-3 text-xs text-muted">Cifras de ejemplo para validar con el equipo.</p>
      </div>
      <div class="grid grid-cols-3 gap-4">
        <figure v-for="(p, i) in equipo" :key="p.n" :class="i === 1 ? 'translate-y-8' : ''">
          <div class="overflow-hidden rounded-[24px] shadow-lg">
            <!-- Reemplazar por la foto real de cada cofundador -->
            <div class="grid aspect-[3/4] place-items-center font-display text-4xl font-extrabold text-ink/70" :style="{ background: p.bg }">
              {{ p.n.split(' ').map((w) => w[0]).join('') }}
            </div>
          </div>
          <figcaption class="mt-3">
            <p class="font-bold leading-tight">{{ p.n }}</p>
            <p class="text-sm text-muted">Cofundador · foto pendiente</p>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
