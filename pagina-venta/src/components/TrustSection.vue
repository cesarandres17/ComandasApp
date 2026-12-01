<script setup lang="ts">
const datos = [
  { cifra: '1 día', titulo: 'Para dejarte funcionando', detalle: 'Subimos tu carta y configuramos tus mesas contigo.', color: 'text-guayaba', fondo: 'bg-[#fde6e1] text-guayaba', icono: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>' },
  { cifra: '7/7', titulo: 'Soporte por WhatsApp', detalle: 'Te responde una persona, también los fines de semana.', color: 'text-hoja', fondo: 'bg-hoja-soft text-hoja', icono: '<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1-5A8 8 0 1 1 21 12Z"/>' },
  { cifra: '$ 0', titulo: 'En equipos nuevos', detalle: 'Usas los celulares y tablets que ya tienes.', color: 'text-[#9a6a10]', fondo: 'bg-mango-soft text-[#9a6a10]', icono: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>' },
]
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
        <ul class="mt-8 grid gap-3 sm:grid-cols-3">
          <li v-for="d in datos" :key="d.titulo" class="flex flex-col gap-3 rounded-2xl border border-line bg-card p-5">
            <span class="grid h-10 w-10 place-items-center rounded-xl" :class="d.fondo">
              <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" v-html="d.icono"></svg>
            </span>
            <p class="tnum font-display text-4xl font-extrabold leading-none" :class="d.color">{{ d.cifra }}</p>
            <div>
              <p class="font-bold leading-snug">{{ d.titulo }}</p>
              <p class="mt-0.5 text-sm leading-snug text-muted">{{ d.detalle }}</p>
            </div>
          </li>
        </ul>
        <p class="mt-3 text-xs text-muted/80">Cifras de ejemplo para validar con el equipo.</p>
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
