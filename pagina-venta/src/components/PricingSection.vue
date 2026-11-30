<script setup lang="ts">
import { ref } from 'vue'
const anual = ref(false)
// Precios de ejemplo: el equipo los define.
const planes = [
  { id: 'esencial', name: 'Esencial', mes: 59000, lema: 'Para poner orden en el local', items: ['Pedidos, mesas y cocina', 'Caja y cierres de turno', 'Carta y control de agotados', 'Usuarios con permisos por rol'], dark: false },
  { id: 'completo', name: 'Completo', mes: 129000, lema: 'Para vender más y crecer', items: ['Todo lo de Esencial', 'Reservas con enlace propio', 'Domicilios con seguimiento por WhatsApp', 'Carta QR con pedido desde la mesa', 'Reportes y exportación a Excel'], dark: true },
]
const fmt = (n: number) => '$ ' + n.toLocaleString('es-CO')
const precio = (m: number) => (anual.value ? Math.round((m * 0.85) / 100) * 100 : m)
</script>

<template>
  <section id="precios" class="border-t border-line bg-card py-20 md:py-28">
    <div class="wrap">
      <div class="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p class="eyebrow text-guayaba">Precios</p>
          <h2 class="mt-3 text-[clamp(2rem,4.4vw,3.4rem)] font-extrabold leading-[1.03]">Pagas por lo que usas. Nada más.</h2>
        </div>
        <div class="flex rounded-full bg-paper p-1.5 text-[15px] font-bold" role="group" aria-label="Periodo de pago">
          <button class="rounded-full px-5 py-2" :class="!anual ? 'bg-card shadow' : 'text-muted'" @click="anual = false">Mensual</button>
          <button class="flex items-center gap-2 rounded-full px-5 py-2" :class="anual ? 'bg-card shadow' : 'text-muted'" @click="anual = true">Anual <span class="rounded-full bg-hoja-soft px-2 py-0.5 text-[11px] text-hoja">−15%</span></button>
        </div>
      </div>

      <div class="mt-10 grid gap-5 md:grid-cols-[1fr_1fr_0.8fr]">
        <div v-for="p in planes" :key="p.id" class="flex flex-col rounded-[28px] p-7" :class="p.dark ? 'bg-ink text-white' : 'border-2 border-line bg-paper'">
          <div class="flex items-center justify-between">
            <p class="font-display text-2xl font-bold" :class="p.dark ? 'text-mango' : ''">{{ p.name }}</p>
            <span v-if="p.dark" class="rounded-full bg-mango px-3 py-1 text-xs font-bold text-ink">El más elegido</span>
          </div>
          <p class="mt-4"><span class="tnum font-mono text-4xl font-bold">{{ fmt(precio(p.mes)) }}</span> <span :class="p.dark ? 'text-white/60' : 'text-muted'">/ mes</span></p>
          <p class="mt-1 text-xs" :class="p.dark ? 'text-white/50' : 'text-muted'">{{ anual ? 'Pagando el año completo' : 'Precio de ejemplo, por definir' }}</p>
          <p class="mt-4 font-semibold" :class="p.dark ? 'text-white' : 'text-hoja'">{{ p.lema }}</p>
          <ul class="mt-4 flex-1 space-y-2.5 text-[15px]">
            <li v-for="i in p.items" :key="i" class="flex gap-2.5"><span :class="p.dark ? 'text-mango' : 'text-hoja'">✓</span>{{ i }}</li>
          </ul>
          <a href="#" class="mt-7 rounded-full py-3.5 text-center font-bold transition" :class="p.dark ? 'bg-guayaba text-white hover:bg-guayaba-dark' : 'bg-ink text-white hover:bg-ink-soft'">Empezar con {{ p.name }}</a>
        </div>

        <div class="flex flex-col rounded-[28px] border-2 border-dashed border-line p-7">
          <p class="font-display text-xl font-bold">Facturación electrónica DIAN</p>
          <p class="mt-2 text-[15px] text-muted">Se suma a cualquier plan. Documento equivalente POS, factura electrónica y notas crédito automáticas.</p>
          <p class="mt-auto pt-6 text-sm font-semibold">Precio según volumen de documentos.</p>
          <a href="#" class="mt-3 rounded-full border-2 border-ink py-3 text-center font-bold transition hover:bg-ink hover:text-white">Cotizar</a>
        </div>
      </div>

      <div class="mt-8 flex flex-wrap gap-2.5">
        <span v-for="c in ['30 días gratis, sin tarjeta', 'Sin comprar equipos', 'Sin permanencia', 'Sin comisión por venta', 'Te ayudamos a montar tu carta', 'Soporte por WhatsApp']" :key="c" class="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold">{{ c }}</span>
      </div>
    </div>
  </section>
</template>
