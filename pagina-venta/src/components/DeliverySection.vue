<script setup lang="ts">
import Person from './Person.vue'
import { fotos } from '../fotos'
import motoFoto from '../assets/fotos/domiciliario-moto.webp'
const pasos = [
  { t: 'Pedido recibido', h: '7:02 p. m.', done: true },
  { t: 'En preparación', h: '7:05 p. m.', done: true },
  { t: 'Listo para salir', h: '7:24 p. m.', done: true },
  { t: 'En camino', h: '7:26 p. m.', done: true, now: true },
  { t: 'Entregado', h: '', done: false },
]
</script>

<template>
  <section class="bg-ink py-20 text-white md:py-28">
    <div class="wrap grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
      <div class="min-w-0">
        <p class="eyebrow text-mango">Domicilios con seguimiento</p>
        <h2 class="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.03]">“¿Mi pedido ya salió?” <span class="text-mango">Ya no te lo preguntan.</span></h2>
        <p class="mt-5 max-w-[34rem] text-lg leading-relaxed text-white/75">
          Con un toque le mandas al cliente un enlace por WhatsApp. Ahí ve en qué va su pedido, quién se lo lleva y por dónde viene en el mapa. Sin pagar comisión a aplicaciones de domicilios.
        </p>
        <div class="mt-8 flex flex-wrap items-center gap-5">
          <a href="#demo" class="rounded-full bg-mango px-7 py-4 font-bold text-ink transition hover:brightness-95">Probarlo en la demo →</a>
          <div class="flex items-center gap-3">
            <div class="h-20 w-32 overflow-hidden rounded-2xl ring-2 ring-white/30">
              <Person :photo="fotos.domiciliario" pos="center 68%" alt="Domiciliario en moto con su caja en una calle de Oaxaca" />
            </div>
            <p class="text-sm text-white/70">Tus domiciliarios ven sus<br />entregas en el celular.</p>
          </div>
        </div>
      </div>

      <div class="relative mx-auto flex w-full max-w-[460px] justify-center sm:max-w-[560px] sm:justify-start">
        <!-- burbuja whatsapp -->
        <div class="absolute -left-2 top-0 z-10 w-[250px] rounded-2xl rounded-tl-sm bg-[#dcf8c6] p-3.5 text-sm text-ink shadow-2xl sm:-left-10">
          <p class="text-xs font-bold text-[#128c4b]">WhatsApp · Asadero Don Chepe</p>
          <p class="mt-1">Hola Carolina, tu pedido #312 ya va en camino 🛵 Míralo aquí:</p>
          <p class="mt-1 break-all text-cielo underline">sazon.co/sigue/312</p>
          <p class="mt-1 text-right text-[10px] text-ink/50">7:26 p. m. ✓✓</p>
        </div>
        <!-- domiciliario en moto, junto al celular -->
        <img :src="motoFoto" alt="Domiciliario sonriente en su moto con pedidos, mostrando el celular" class="pointer-events-none absolute -bottom-6 right-0 z-20 hidden w-[270px] drop-shadow-[0_20px_30px_rgba(0,0,0,.45)] sm:block lg:-right-10 lg:w-[300px]" />
        <div aria-hidden="true" class="absolute bottom-0 right-4 hidden h-64 w-64 rounded-full bg-mango/20 blur-3xl sm:block"></div>
        <!-- teléfono -->
        <div class="relative z-10 mt-36 w-[290px] sm:ml-6 rounded-[38px] border-[8px] border-[#0f1a21] bg-card p-4 text-ink shadow-2xl">
          <p class="text-xs font-semibold text-muted">Seguimiento de tu pedido</p>
          <p class="font-display text-lg font-bold">Pedido #312</p>
          <!-- mapa -->
          <div class="relative mt-3 h-32 overflow-hidden rounded-2xl bg-[#e8efe6]">
            <svg viewBox="0 0 260 130" class="absolute inset-0 h-full w-full" preserveAspectRatio="none">
              <path d="M0 40 H260 M0 95 H260 M60 0 V130 M170 0 V130" stroke="#fff" stroke-width="10" />
              <path d="M30 110 C80 100 90 60 140 55 S 210 30 235 22" stroke="#e8553e" stroke-width="4" fill="none" stroke-dasharray="6 6" />
              <circle cx="235" cy="22" r="8" fill="#1c2b36" />
              <circle cx="140" cy="55" r="9" fill="#e8553e" />
            </svg>
            <span class="absolute bottom-2 left-2 rounded-full bg-card px-2 py-0.5 text-[11px] font-bold">Llega en ~9 min</span>
          </div>
          <ol class="mt-4 space-y-2.5">
            <li v-for="p in pasos" :key="p.t" class="flex items-center gap-3 text-sm">
              <span class="grid h-5 w-5 place-items-center rounded-full text-[10px] text-white" :class="p.now ? 'live-dot bg-hoja' : p.done ? 'bg-hoja' : 'bg-line'">{{ p.done ? '✓' : '' }}</span>
              <span class="flex-1" :class="p.now ? 'font-bold text-hoja' : p.done ? '' : 'text-muted'">{{ p.t }}</span>
              <span class="tnum text-xs text-muted">{{ p.h }}</span>
            </li>
          </ol>
          <div class="mt-4 rounded-xl bg-paper px-3 py-2 text-sm"><span class="text-muted">Te lo lleva:</span> <b>Wilmer</b></div>
        </div>
      </div>
    </div>
  </section>
</template>
