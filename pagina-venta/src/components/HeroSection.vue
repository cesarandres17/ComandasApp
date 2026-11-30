<script setup lang="ts">
import Person from './Person.vue'
import { fotos } from '../fotos'
</script>

<template>
  <section class="relative overflow-hidden">
    <div class="wrap grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr]">
      <div class="min-w-0">
        <p class="eyebrow text-guayaba">Restaurantes · Asaderos · Cafés · Comidas rápidas</p>
        <h1 class="mt-4 text-[clamp(2.6rem,6vw,4.6rem)] font-extrabold leading-[0.98]">
          Menos carreras en el servicio.
          <span class="relative whitespace-nowrap">
            <span class="relative z-10">Más tiempo</span>
            <span class="absolute inset-x-0 bottom-1 z-0 h-4 rounded bg-mango/70"></span>
          </span>
          para tu gente.
        </h1>
        <p class="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">
          Mesas, reservas, pedidos, cocina, domicilios y caja en un solo sistema que funciona en los celulares y tablets que ya tienen en tu local.
          Lo montamos contigo y te acompañamos por WhatsApp.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="#demo" class="rounded-full bg-ink px-7 py-4 text-base font-bold text-white transition hover:bg-ink-soft">Ver la demo, sin registro →</a>
          <a href="#precios" class="rounded-full border-2 border-line bg-card px-7 py-4 text-base font-bold transition hover:border-ink">Crear mi restaurante</a>
        </div>
        <ul class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink/70">
          <li class="flex items-center gap-1.5"><span class="text-hoja">✓</span> Sin comprar equipos</li>
          <li class="flex items-center gap-1.5"><span class="text-hoja">✓</span> Sin permanencia</li>
          <li class="flex items-center gap-1.5"><span class="text-hoja">✓</span> Soporte humano por WhatsApp</li>
        </ul>
      </div>

      <!-- Collage de personas + pantallas -->
      <div class="relative mx-auto w-full max-w-[540px]">
        <div class="grid grid-cols-[1.25fr_1fr] gap-4">
          <figure class="row-span-2 overflow-hidden rounded-[28px] shadow-xl">
            <Person class="aspect-[4/5]" :photo="fotos.familia" pos="68% center" alt="Familia brindando en un restaurante de Manizales" />
          </figure>
          <figure class="overflow-hidden rounded-[24px] shadow-lg">
            <Person class="aspect-square" :photo="fotos.mesero" pos="48% 0%" alt="Mesero sonriente atendiendo una mesa" />
          </figure>
          <figure class="overflow-hidden rounded-[24px] shadow-lg">
            <Person class="aspect-square" :photo="fotos.cocinera" pos="72% center" alt="Cocinera sonriente preparando comida" />
          </figure>
        </div>

        <!-- comanda flotante -->
        <div class="floaty absolute -left-4 bottom-10 w-[190px] rotate-[-4deg] rounded-md bg-card p-3 font-mono text-[11px] shadow-2xl sm:-left-10">
          <div class="flex justify-between font-bold"><span>COMANDA #218</span><span class="text-guayaba">MESA 6</span></div>
          <div class="my-2 border-t border-dashed border-ink/30"></div>
          <p>2 × Bandeja paisa</p>
          <p>1 × Ajiaco santafereño</p>
          <p class="text-muted">  · sin alcaparras</p>
          <p>3 × Limonada de coco</p>
          <div class="my-2 border-t border-dashed border-ink/30"></div>
          <p class="text-hoja">● Enviada a cocina 12:41</p>
        </div>
        <!-- chip ventas -->
        <div class="absolute -right-2 -bottom-8 rounded-2xl bg-ink px-4 py-3 text-white shadow-xl sm:-right-6">
          <p class="text-[11px] font-semibold uppercase tracking-wider text-white/60">Ventas de hoy</p>
          <p class="tnum font-display text-2xl font-bold">$ 1.384.500</p>
          <p class="text-xs text-mango">▲ 12% vs. el martes pasado</p>
        </div>
      </div>
    </div>

    <!-- cinta de tipos de negocio -->
    <div class="border-y border-line bg-card">
      <div class="wrap flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 text-sm font-semibold text-ink/60">
        <span class="text-ink">Pensado para negocios de comida en Colombia:</span>
        <span>Restaurantes de corrientazo</span><span>Asaderos</span><span>Cafeterías</span><span>Pizzerías</span><span>Comidas rápidas</span><span>Bares</span>
      </div>
    </div>
  </section>
</template>
