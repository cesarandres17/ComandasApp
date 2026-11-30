<script setup lang="ts">
import { ref } from 'vue'
const open = ref(false)
const links = [
  { href: '#funciones', label: 'Funciones' },
  { href: '#cocina', label: 'Cocina' },
  { href: '#precios', label: 'Precios' },
  { href: '#preguntas', label: 'Preguntas' },
]
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
    <nav class="wrap flex h-[72px] items-center gap-6">
      <a href="#" class="flex items-center gap-2.5 font-display text-xl font-extrabold">
        <span class="grid h-9 w-9 place-items-center rounded-xl bg-guayaba text-white">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 11h16a8 8 0 0 1-16 0Z" /><path d="M9 3c-1 1.5 1 2.5 0 4M14 3c-1 1.5 1 2.5 0 4" /></svg>
        </span>
        Sazón
        <span class="rounded-md bg-mango-soft px-1.5 py-0.5 font-sans text-[10px] font-bold uppercase tracking-wider text-ink/70">nombre provisional</span>
      </a>

      <ul class="ml-4 hidden items-center gap-6 text-[15px] font-medium text-ink/75 lg:flex">
        <li v-for="l in links" :key="l.href"><a :href="l.href" class="hover:text-ink">{{ l.label }}</a></li>
      </ul>

      <div class="ml-auto hidden items-center gap-3 md:flex">
        <!-- Demo más grande y visible, como se pidió -->
        <a href="#demo" class="group flex items-center gap-2.5 rounded-full border-2 border-ink px-5 py-2.5 text-[16px] font-bold transition hover:bg-ink hover:text-white">
          <span class="live-dot h-2.5 w-2.5 rounded-full bg-hoja"></span>
          Ver demo en vivo
        </a>
        <a href="#" class="px-2 text-[15px] font-semibold text-ink/75 hover:text-ink">Ingresar</a>
        <a href="#precios" class="rounded-full bg-guayaba px-5 py-3 text-[15px] font-bold text-white shadow-[0_6px_18px_-6px_rgb(232_85_62/.7)] transition hover:bg-guayaba-dark">Prueba gratis</a>
      </div>

      <button class="ml-auto rounded-lg p-2 md:hidden" :aria-expanded="open" aria-label="Abrir menú" @click="open = !open">
        <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
    </nav>
    <div v-if="open" class="wrap flex flex-col gap-3 pb-5 md:hidden">
      <a v-for="l in links" :key="l.href" :href="l.href" class="py-1 font-medium" @click="open = false">{{ l.label }}</a>
      <a href="#demo" class="flex items-center justify-center gap-2 rounded-full border-2 border-ink py-3 font-bold"><span class="h-2.5 w-2.5 rounded-full bg-hoja"></span>Ver demo en vivo</a>
      <a href="#precios" class="rounded-full bg-guayaba py-3 text-center font-bold text-white">Prueba gratis</a>
    </div>
  </header>
</template>
