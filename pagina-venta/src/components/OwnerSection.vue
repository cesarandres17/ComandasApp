<script setup lang="ts">
import Person from './Person.vue'
import { fotos } from '../fotos'
const barras = [22, 30, 64, 92, 58, 34, 26, 40, 70, 96, 78, 44]
const horas = ['11', '12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10']
</script>

<template>
  <section class="border-y border-line bg-card py-20 md:py-28">
    <div class="wrap">
      <div class="grid min-w-0 gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <p class="eyebrow text-guayaba">Para la dueña o el dueño</p>
          <h2 class="mt-3 text-[clamp(2rem,4.2vw,3.2rem)] font-extrabold leading-[1.03]">Tu negocio en el bolsillo, aunque no estés en el local.</h2>
          </div>
        <div>
          <p class="text-lg leading-relaxed text-muted">Ventas por hora, cuánto entró por Nequi y cuánto en efectivo, qué platos se venden más y cómo va la caja. Todo en vivo, desde el celular.</p>
          <ul class="mt-6 space-y-3 text-[15px]">
            <li class="flex gap-3"><span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-hoja-soft text-xs font-bold text-hoja">✓</span>Comparas hoy contra la misma semana del mes pasado.</li>
            <li class="flex gap-3"><span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-hoja-soft text-xs font-bold text-hoja">✓</span>Cada anulación o descuento queda registrado con nombre y hora.</li>
            <li class="flex gap-3"><span class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-hoja-soft text-xs font-bold text-hoja">✓</span>Exportas a Excel para tu contador cuando quieras.</li>
          </ul>
        </div>
      </div>

      <div class="mt-12 grid items-end gap-8 md:grid-cols-[260px_1fr]">
        <!-- persona trabajadora junto al tablero -->
        <figure class="relative mx-auto w-full max-w-[260px]">
          <div class="overflow-hidden rounded-[28px] shadow-lg">
            <Person class="aspect-[4/5]" :photo="fotos.duena" pos="70% center" alt="Dueña de una fonda revisando el celular en su local" />
          </div>
          <figcaption class="absolute -bottom-4 left-4 right-4 rounded-xl bg-ink px-3 py-2 text-center text-xs font-semibold text-white shadow-lg">
            Revisando el día desde el celular
          </figcaption>
        </figure>
        <!-- tablero -->
      <div class="min-w-0 rounded-[28px] border border-line bg-paper p-4 shadow-xl sm:p-6">
        <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
          <div v-for="k in [['Ventas hoy','$ 1.384.500','text-hoja'],['Pedidos','47','text-cielo'],['Ticket promedio','$ 29.457','text-[#9a6a10]'],['Mesas ocupadas','7 de 12','text-guayaba']]" :key="k[0]" class="rounded-2xl bg-card p-3.5">
            <p class="text-xs font-semibold text-muted">{{ k[0] }}</p>
            <p class="tnum mt-1 whitespace-nowrap font-display text-lg font-bold xl:text-xl" :class="k[2]">{{ k[1] }}</p>
          </div>
        </div>
        <div class="mt-3 grid gap-3 md:grid-cols-[1.5fr_1fr]">
          <div class="rounded-2xl bg-card p-4">
            <p class="text-sm font-bold">Ventas por hora</p>
            <div class="mt-4 flex h-36 items-end gap-1.5">
              <div v-for="(b, i) in barras" :key="i" class="flex-1 rounded-t-md" :class="b > 85 ? 'bg-guayaba' : 'bg-hoja/80'" :style="{ height: b + '%' }"></div>
            </div>
            <div class="mt-1.5 flex gap-1.5 text-center text-[10px] text-muted">
              <span v-for="h in horas" :key="h" class="flex-1">{{ h }}</span>
            </div>
            <p class="mt-2 text-xs text-muted">Horas pico: almuerzo de 1 a 2 p. m. y comida de 8 a 9 p. m.</p>
          </div>
          <div class="rounded-2xl bg-card p-4">
            <p class="text-sm font-bold">¿Cómo te pagaron?</p>
            <ul class="mt-3 space-y-2.5 text-sm">
              <li v-for="m in [['Efectivo',44,'bg-hoja'],['Nequi',23,'bg-[#7b3fe4]'],['Tarjeta',26,'bg-cielo'],['Daviplata',7,'bg-guayaba']]" :key="m[0]">
                <div class="flex justify-between"><span>{{ m[0] }}</span><span class="tnum font-semibold">{{ m[1] }}%</span></div>
                <div class="mt-1 h-1.5 rounded-full bg-paper"><div class="h-1.5 rounded-full" :class="m[2]" :style="{ width: m[1] + '%' }"></div></div>
              </li>
            </ul>
          </div>
        </div>
        <div class="mt-3 rounded-2xl bg-card p-4">
          <p class="text-sm font-bold">Lo más vendido hoy</p>
          <div class="mt-2 flex flex-wrap gap-2 text-sm">
            <span class="rounded-full bg-mango-soft px-3 py-1 font-semibold">1. Bandeja paisa · 18</span>
            <span class="rounded-full bg-paper px-3 py-1">2. Churrasco · 11</span>
            <span class="rounded-full bg-paper px-3 py-1">3. Ajiaco · 9</span>
            <span class="rounded-full bg-paper px-3 py-1">4. Limonada de coco · 31</span>
          </div>
        </div>
      </div>
      </div>
    </div>
  </section>
</template>
