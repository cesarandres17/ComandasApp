<script setup lang="ts">
import Person from './Person.vue'
import { fotos } from '../fotos'
import motoFoto from '../assets/fotos/domiciliario-moto.webp'
</script>

<template>
  <section class="relative overflow-hidden bg-ink py-20 text-white md:py-28">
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

      <div class="relative mx-auto flex w-full max-w-[460px] justify-center sm:max-w-[560px] xl:justify-start">
        <!-- teléfono con conversación de WhatsApp -->
        <div class="relative z-10 w-[300px] overflow-hidden rounded-[40px] border-[8px] border-[#0f1a21] bg-[#efeae2] text-[#111b21] shadow-2xl sm:ml-6">
          <!-- barra de estado -->
          <div class="flex items-center justify-between bg-[#008069] px-5 pb-1 pt-2 text-[10px] font-semibold text-white">
            <span class="tnum">7:27</span><span class="h-4 w-16 rounded-full bg-[#0f1a21]"></span><span>5G ▮▮▮</span>
          </div>
          <!-- encabezado del chat -->
          <div class="flex items-center gap-2.5 bg-[#008069] px-3 pb-2.5 pt-1 text-white">
            <span class="text-lg leading-none">←</span>
            <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mango font-display text-sm font-extrabold text-ink">DC</span>
            <div class="min-w-0 flex-1 leading-tight">
              <p class="truncate text-[15px] font-semibold">Asadero Don Chepe</p>
              <p class="text-[11px] text-white/80">en línea</p>
            </div>
            <span class="text-sm">⋮</span>
          </div>
          <!-- mensajes -->
          <div class="wa-fondo flex flex-col gap-1.5 px-2.5 py-3 text-[13px] leading-snug">
            <span class="mx-auto rounded-md bg-white/90 px-2 py-0.5 text-[10px] font-medium text-[#54656f] shadow-sm">HOY</span>
            <div class="ml-auto max-w-[82%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 py-1.5 shadow-sm">
              Hola 👋 quiero 2 bandejas paisas para la Cra 14 # 22-10
              <span class="float-right ml-2 mt-1.5 text-[10px] text-[#667781]">6:58 <span class="text-[#53bdeb]">✓✓</span></span>
            </div>
            <div class="max-w-[82%] rounded-lg rounded-tl-none bg-white px-2.5 py-1.5 shadow-sm">
              ¡Hola Carolina! Recibimos tu pedido <b>#312</b> ✅ Total: $ 64.000
              <span class="float-right ml-2 mt-1.5 text-[10px] text-[#667781]">7:02</span>
            </div>
            <div class="max-w-[86%] overflow-hidden rounded-lg rounded-tl-none bg-white shadow-sm">
              <!-- vista previa del enlace -->
              <div class="m-1 overflow-hidden rounded-md bg-[#f5f6f6]">
                <div class="relative h-24 bg-[#e8efe6]">
                  <svg viewBox="0 0 260 96" class="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                    <path d="M0 30 H260 M0 72 H260 M60 0 V96 M170 0 V96" stroke="#fff" stroke-width="9" />
                    <path d="M28 84 C80 76 90 46 140 42 S 210 22 236 16" stroke="#e8553e" stroke-width="4" fill="none" stroke-dasharray="6 6" />
                    <circle cx="236" cy="16" r="7" fill="#1c2b36" />
                    <circle cx="140" cy="42" r="8" fill="#e8553e" />
                  </svg>
                  <span class="absolute bottom-1.5 left-1.5 rounded-full bg-white px-2 py-0.5 text-[10px] font-bold">🛵 Llega en ~9 min</span>
                </div>
                <div class="px-2 py-1.5">
                  <p class="text-[12px] font-semibold">Sigue tu pedido #312</p>
                  <p class="text-[11px] text-[#667781]">Wilmer va en camino con tu pedido</p>
                  <p class="text-[10px] text-[#667781]">sazon.co</p>
                </div>
              </div>
              <div class="px-2.5 pb-1.5">
                Tu pedido ya va en camino 🛵 Míralo aquí: <span class="break-all text-[#027eb5] underline">sazon.co/sigue/312</span>
                <span class="float-right ml-2 mt-1.5 text-[10px] text-[#667781]">7:26</span>
              </div>
            </div>
            <div class="ml-auto max-w-[82%] rounded-lg rounded-tr-none bg-[#d9fdd3] px-2.5 py-1.5 shadow-sm">
              ¡Súper, gracias! 🙌
              <span class="float-right ml-2 mt-1.5 text-[10px] text-[#667781]">7:27 <span class="text-[#53bdeb]">✓✓</span></span>
            </div>
          </div>
          <!-- barra para escribir -->
          <div class="flex items-center gap-2 bg-[#efeae2] px-2 pb-3 pt-1">
            <div class="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-2 text-[13px] text-[#667781] shadow-sm">🙂 <span>Mensaje</span></div>
            <span class="grid h-9 w-9 place-items-center rounded-full bg-[#00a884] text-white">
              <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.9V21h2v-2.1A7 7 0 0 0 19 12h-2Z"/></svg>
            </span>
          </div>
        </div>
      </div>
    </div>
    <!-- domiciliario en moto, abajo a la derecha de la sección -->
    <img :src="motoFoto" alt="Domiciliario sonriente en su moto con pedidos, mostrando el celular" class="pointer-events-none absolute bottom-0 right-0 z-0 hidden h-[88%] max-h-[470px] w-auto drop-shadow-[0_18px_28px_rgba(0,0,0,.35)] xl:block 2xl:max-h-[740px]" />
  </section>
</template>
