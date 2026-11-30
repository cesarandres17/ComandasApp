<script setup lang="ts">
import { computed, ref } from 'vue'
import Person from './Person.vue'
import { fotos } from '../fotos'

type Mock = 'mesas' | 'reservas' | 'pedido' | 'qr' | 'caja' | 'dian'
interface Feature { id: string; name: string; desc: string; mock: Mock; plan: 'Esencial' | 'Completo' | 'Adicional'; caption: string }
interface Group { id: string; label: string; features: Feature[] }

const groups: Group[] = [
  {
    id: 'salon', label: 'Salón y reservas',
    features: [
      { id: 'mesas', name: 'Mapa de mesas', desc: 'Libres, ocupadas y por cobrar, en vivo en todas las tablets.', mock: 'mesas', plan: 'Esencial', caption: 'Ves todo el salón de un vistazo. Unes mesas, cambias clientes de mesa y divides la cuenta sin enredos.' },
      { id: 'reservas', name: 'Reservas', desc: 'Tus clientes reservan con un enlace y tú asignas la mesa.', mock: 'reservas', plan: 'Completo', caption: 'Las reservas llegan solas, con nombre, hora y número de personas. La mesa queda apartada en el mapa.' },
    ],
  },
  {
    id: 'vender', label: 'Vender',
    features: [
      { id: 'pedidos', name: 'Pedidos por rondas', desc: 'Mesa, para llevar y domicilio en la misma pantalla.', mock: 'pedido', plan: 'Esencial', caption: 'El mesero toma el pedido en el celular, con términos y adiciones. Cada ronda va directo a cocina.' },
      { id: 'qr', name: 'Carta digital QR', desc: 'Tu menú siempre al día. El cliente puede pedir desde la mesa.', mock: 'qr', plan: 'Completo', caption: 'Si se acaba un plato, lo marcas como agotado y desaparece de la carta al instante.' },
    ],
  },
  {
    id: 'controlar', label: 'Caja y control',
    features: [
      { id: 'caja', name: 'Caja y cierres', desc: 'Apertura, cierre de turno y cuadre por medio de pago.', mock: 'caja', plan: 'Esencial', caption: 'Efectivo, Nequi, Daviplata y tarjeta cuadrados al final del turno, con egresos y pagos a domiciliarios.' },
      { id: 'dian', name: 'Facturación electrónica', desc: 'Documento equivalente POS y factura electrónica ante la DIAN.', mock: 'dian', plan: 'Adicional', caption: 'Imprime la tirilla con CUFE y código QR. Las anulaciones generan su nota crédito automáticamente.' },
    ],
  },
]

const groupId = ref('salon')
const featureId = ref('mesas')
const group = computed(() => groups.find((g) => g.id === groupId.value)!)
const feature = computed(() => group.value.features.find((f) => f.id === featureId.value) ?? group.value.features[0])
function pickGroup(id: string) {
  groupId.value = id
  featureId.value = groups.find((g) => g.id === id)!.features[0].id
}

const mesas = [
  { n: 1, s: 'libre', p: 2, z: 'Salón' }, { n: 2, s: 'ocupada', p: 4, z: 'Salón' }, { n: 3, s: 'ocupada', p: 4, z: 'Salón' },
  { n: 4, s: 'reservada', p: 6, z: 'Terraza' }, { n: 5, s: 'libre', p: 2, z: 'Terraza' }, { n: 6, s: 'cobrar', p: 4, z: 'Salón' },
  { n: 7, s: 'libre', p: 4, z: 'Terraza' }, { n: 8, s: 'ocupada', p: 2, z: 'Barra' }, { n: 9, s: 'reservada', p: 8, z: 'Salón' },
  { n: 10, s: 'libre', p: 4, z: 'Salón' }, { n: 11, s: 'ocupada', p: 2, z: 'Barra' }, { n: 12, s: 'libre', p: 6, z: 'Terraza' },
]
const estado: Record<string, { label: string; cls: string }> = {
  libre: { label: 'Libre', cls: 'border-hoja/40 bg-hoja-soft text-hoja' },
  ocupada: { label: 'Ocupada', cls: 'border-guayaba/40 bg-[#fde6e1] text-guayaba-dark' },
  reservada: { label: 'Reservada', cls: 'border-mango/60 bg-mango-soft text-[#9a6a10]' },
  cobrar: { label: 'Por cobrar', cls: 'border-cielo/40 bg-[#e1ebf8] text-cielo' },
}
const reservas = [
  { h: '12:30', n: 'Familia Restrepo', p: 6, m: 'Mesa 4', ok: true },
  { h: '13:00', n: 'Laura Giraldo', p: 2, m: 'Mesa 5', ok: true },
  { h: '13:15', n: 'Cumpleaños Andrés', p: 8, m: 'Mesa 9', ok: true },
  { h: '19:30', n: 'Jorge Cardona', p: 4, m: 'Sin asignar', ok: false },
]
</script>

<template>
  <section id="funciones" class="py-20 md:py-28">
    <div class="wrap">
      <div class="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end">
        <div>
          <p class="eyebrow text-guayaba">Todo en un solo sistema</p>
          <h2 class="mt-3 text-[clamp(2.1rem,4.6vw,3.6rem)] font-extrabold leading-[1.02]">Del saludo en la puerta al cierre de caja.</h2>
        </div>
        <p class="text-lg leading-relaxed text-muted">Activa solo lo que tu negocio usa. Si mañana empiezas a recibir reservas o domicilios, lo enciendes y ya.</p>
      </div>

      <div class="mt-10 flex flex-wrap gap-2" role="tablist">
        <button
          v-for="g in groups" :key="g.id" role="tab" :aria-selected="g.id === groupId"
          class="rounded-full border-2 px-5 py-2.5 text-[15px] font-bold transition"
          :class="g.id === groupId ? 'border-ink bg-ink text-white' : 'border-line bg-card hover:border-ink/40'"
          @click="pickGroup(g.id)"
        >{{ g.label }}</button>
      </div>

      <div class="mt-8 grid gap-8 lg:grid-cols-[360px_1fr]">
        <!-- lista de funciones + persona -->
        <div class="flex min-w-0 flex-col gap-3">
          <button
            v-for="f in group.features" :key="f.id"
            class="rounded-2xl border-2 p-5 text-left transition"
            :class="f.id === feature.id ? 'border-ink bg-card shadow-md' : 'border-transparent bg-card/60 hover:bg-card'"
            @click="featureId = f.id"
          >
            <div class="flex items-center justify-between gap-3">
              <span class="font-display text-lg font-bold">{{ f.name }}</span>
              <span class="rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide"
                :class="f.plan === 'Esencial' ? 'bg-hoja-soft text-hoja' : f.plan === 'Completo' ? 'bg-ink text-white' : 'bg-mango-soft text-[#9a6a10]'">{{ f.plan }}</span>
            </div>
            <p class="mt-1 text-[15px] text-muted">{{ f.desc }}</p>
          </button>

          <figure class="mt-2 flex items-center gap-4 rounded-2xl bg-mango-soft p-4">
            <div class="h-20 w-20 shrink-0 overflow-hidden rounded-full">
              <Person :photo="fotos.senora" pos="center 30%" alt="Señora sonriente con delantal en su restaurante" />
            </div>
            <figcaption class="text-[15px] leading-snug">
              <span class="font-bold">"Mesa para cuatro, ¿a nombre de quién?"</span><br />
              <span class="text-muted">Tu anfitriona sabe qué mesa está libre sin ir a mirar.</span>
            </figcaption>
          </figure>
        </div>

        <!-- pantalla -->
        <div class="min-w-0 overflow-hidden rounded-[28px] bg-ink p-4 text-ink sm:p-7">
          <div class="overflow-hidden rounded-2xl bg-card shadow-2xl">
            <div class="flex items-center gap-2 border-b border-line bg-paper px-4 py-2.5">
              <span class="h-2.5 w-2.5 rounded-full bg-guayaba/70"></span><span class="h-2.5 w-2.5 rounded-full bg-mango"></span><span class="h-2.5 w-2.5 rounded-full bg-hoja/70"></span>
              <span class="ml-3 rounded-md bg-card px-3 py-0.5 text-xs text-muted">{{ feature.name }}</span>
            </div>

            <div class="min-h-[330px] p-4 sm:p-5">
              <!-- MESAS -->
              <div v-if="feature.mock === 'mesas'">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <p class="font-display text-lg font-bold">Salón principal</p>
                  <div class="flex flex-wrap gap-2 text-[11px] font-semibold">
                    <span v-for="(v, k) in estado" :key="k" class="rounded-full border px-2 py-0.5" :class="v.cls">{{ v.label }}</span>
                  </div>
                </div>
                <div class="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
                  <div v-for="m in mesas" :key="m.n" class="rounded-xl border-2 p-2.5 text-center" :class="estado[m.s].cls">
                    <p class="font-display text-xl font-extrabold">{{ m.n }}</p>
                    <p class="text-[10px] font-semibold opacity-80">{{ m.p }} pers · {{ m.z }}</p>
                    <p class="mt-1 text-[10px] font-bold">{{ estado[m.s].label }}</p>
                  </div>
                </div>
                <div class="mt-4 flex flex-wrap gap-3 text-xs text-muted">
                  <span class="tnum">5 libres · 4 ocupadas · 2 reservadas · 1 por cobrar</span>
                </div>
              </div>

              <!-- RESERVAS -->
              <div v-else-if="feature.mock === 'reservas'">
                <div class="flex items-center justify-between">
                  <p class="font-display text-lg font-bold">Reservas de hoy</p>
                  <span class="rounded-full bg-hoja-soft px-3 py-1 text-xs font-bold text-hoja">Enlace activo</span>
                </div>
                <ul class="mt-4 divide-y divide-line">
                  <li v-for="r in reservas" :key="r.n" class="flex items-center gap-4 py-3">
                    <span class="tnum w-14 font-mono text-sm font-bold">{{ r.h }}</span>
                    <div class="min-w-0 flex-1">
                      <p class="truncate font-semibold">{{ r.n }}</p>
                      <p class="text-xs text-muted">{{ r.p }} personas</p>
                    </div>
                    <span class="rounded-lg px-2.5 py-1 text-xs font-bold" :class="r.ok ? 'bg-mango-soft text-[#9a6a10]' : 'bg-paper text-muted'">{{ r.m }}</span>
                  </li>
                </ul>
                <div class="mt-3 rounded-xl border border-dashed border-line p-3 text-sm text-muted">
                  Tus clientes reservan en <span class="font-mono text-ink">sazon.co/r/tu-restaurante</span>
                </div>
              </div>

              <!-- PEDIDO -->
              <div v-else-if="feature.mock === 'pedido'" class="grid gap-4 sm:grid-cols-[1fr_220px]">
                <div>
                  <p class="font-display text-lg font-bold">Mesa 3 · Ronda 2</p>
                  <div class="mt-3 grid grid-cols-2 gap-2">
                    <div v-for="p in ['Bandeja paisa', 'Ajiaco', 'Churrasco', 'Mojarra frita', 'Limonada', 'Jugo de lulo']" :key="p" class="rounded-xl border border-line bg-paper px-3 py-3 text-sm font-semibold">{{ p }}</div>
                  </div>
                </div>
                <div class="rounded-xl bg-paper p-3 font-mono text-xs">
                  <p class="font-bold">Pedido</p>
                  <p class="mt-2">1 × Churrasco 300 g</p><p class="text-muted">  término 3/4</p>
                  <p>2 × Jugo de lulo</p><p class="text-muted">  en agua</p>
                  <div class="my-2 border-t border-dashed border-ink/30"></div>
                  <p class="tnum flex justify-between font-bold"><span>Total</span><span>$ 58.000</span></p>
                  <div class="mt-3 rounded-lg bg-guayaba py-2 text-center font-sans font-bold text-white">Enviar a cocina</div>
                </div>
              </div>

              <!-- QR -->
              <div v-else-if="feature.mock === 'qr'" class="flex flex-wrap items-center justify-center gap-8">
                <div class="w-[200px] rounded-[26px] border-[6px] border-ink bg-paper p-3">
                  <p class="text-center font-display font-bold">Carta</p>
                  <div class="mt-2 space-y-2 text-xs">
                    <div class="flex justify-between rounded-lg bg-card p-2"><span>Sancocho de gallina</span><span class="tnum font-bold">$ 24.000</span></div>
                    <div class="flex justify-between rounded-lg bg-card p-2"><span>Arepa de choclo</span><span class="tnum font-bold">$ 9.000</span></div>
                    <div class="flex justify-between rounded-lg bg-card p-2 opacity-50"><span>Posta negra</span><span class="font-bold text-guayaba">Agotado</span></div>
                    <div class="flex justify-between rounded-lg bg-card p-2"><span>Aguapanela</span><span class="tnum font-bold">$ 4.000</span></div>
                  </div>
                  <div class="mt-3 rounded-full bg-guayaba py-2 text-center text-xs font-bold text-white">Pedir a la mesa 7</div>
                </div>
                <div class="grid h-36 w-36 grid-cols-6 gap-1 rounded-xl bg-card p-3 shadow-inner">
                  <span v-for="i in 36" :key="i" class="rounded-[2px]" :class="[1,2,3,7,9,13,14,15,5,6,11,12,17,19,22,23,25,26,27,31,33,34,36].includes(i) ? 'bg-ink' : 'bg-transparent'"></span>
                </div>
              </div>

              <!-- CAJA -->
              <div v-else-if="feature.mock === 'caja'">
                <div class="flex items-center justify-between">
                  <p class="font-display text-lg font-bold">Cierre de turno · Tarde</p>
                  <span class="rounded-full bg-hoja-soft px-3 py-1 text-xs font-bold text-hoja">Cuadrada</span>
                </div>
                <div class="mt-4 grid gap-2 sm:grid-cols-2">
                  <div v-for="m in [['Efectivo','$ 612.000'],['Nequi','$ 318.500'],['Daviplata','$ 96.000'],['Tarjeta','$ 358.000']]" :key="m[0]" class="flex justify-between rounded-xl bg-paper px-4 py-3">
                    <span class="font-semibold">{{ m[0] }}</span><span class="tnum font-mono font-bold">{{ m[1] }}</span>
                  </div>
                </div>
                <div class="mt-3 flex justify-between rounded-xl border border-line px-4 py-3 text-sm">
                  <span class="text-muted">Egresos (gas, hielo, domiciliarios)</span><span class="tnum font-mono font-bold text-guayaba">− $ 142.000</span>
                </div>
                <div class="mt-3 flex justify-between rounded-xl bg-ink px-4 py-3 text-white">
                  <span class="font-bold">Utilidad del día</span><span class="tnum font-mono font-bold text-mango">$ 1.242.500</span>
                </div>
              </div>

              <!-- DIAN -->
              <div v-else class="flex flex-wrap items-start justify-center gap-6">
                <div class="w-[230px] bg-paper p-4 font-mono text-[11px] shadow-md">
                  <p class="text-center font-bold">RESTAURANTE LA ESQUINA</p>
                  <p class="text-center text-muted">NIT 900.123.456-7</p>
                  <p class="mt-2 text-center">Documento equivalente POS</p>
                  <p class="text-center font-bold">POS-1043</p>
                  <div class="my-2 border-t border-dashed border-ink/30"></div>
                  <p class="flex justify-between"><span>1 Bandeja paisa</span><span>32.000</span></p>
                  <p class="flex justify-between"><span>2 Limonada</span><span>14.000</span></p>
                  <div class="my-2 border-t border-dashed border-ink/30"></div>
                  <p class="flex justify-between font-bold"><span>TOTAL</span><span>46.000</span></p>
                  <p class="mt-2 break-all text-[9px] text-muted">CUDE: 8f3a…c91e</p>
                  <div class="mx-auto mt-2 grid h-16 w-16 grid-cols-5 gap-0.5">
                    <span v-for="i in 25" :key="i" :class="[1,2,4,5,6,8,10,13,16,18,20,21,22,24,25].includes(i) ? 'bg-ink' : ''"></span>
                  </div>
                </div>
                <p class="max-w-[220px] text-sm text-muted">Conexión con proveedores tecnológicos habilitados por la DIAN. Lo activas cuando lo necesites.</p>
              </div>
            </div>
          </div>
          <p class="mt-5 text-[15px] leading-relaxed text-white/80">{{ feature.caption }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
