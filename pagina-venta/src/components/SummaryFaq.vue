<script setup lang="ts">
import { ref } from 'vue'
const resumen = [
  ['Qué es', 'Un sistema para administrar tu restaurante: mesas, reservas, pedidos, cocina, domicilios con seguimiento, caja, reportes y facturación electrónica.'],
  ['Para quién', 'Restaurantes, asaderos, cafeterías, pizzerías, bares y negocios de comida de 1 a 30 empleados.'],
  ['Dónde', 'Toda Colombia. En español, en pesos y con Nequi, Daviplata, tarjeta y efectivo.'],
  ['Equipos', 'Ninguno nuevo. Usas los celulares, tablets y computadores que ya tienes.'],
  ['Precio', 'Dos planes mensuales y un adicional de facturación. Pagando el año ahorras 15 %.'],
  ['Prueba', '30 días gratis con todo activado y una demo abierta sin registrarte.'],
]
const faqs = [
  ['¿Sirve si mi negocio es pequeño?', 'Sí. Muchos negocios empiezan con un solo celular para tomar pedidos y una tablet en la cocina. Activas más módulos cuando los necesites.'],
  ['¿Tengo que comprar equipos?', 'No. Funciona en el navegador de cualquier celular, tablet o computador. Si ya tienes impresora térmica, también la puedes usar.'],
  ['¿Qué pasa si se cae el internet?', 'El sistema reintenta solo y sincroniza los pedidos cuando vuelve la conexión, para que no pierdas ventas en el servicio.'],
  ['¿Puedo manejar reservas?', 'Sí. En el plan Completo tienes un enlace propio para que tus clientes reserven. Las reservas quedan apartadas en el mapa de mesas.'],
  ['¿Cómo funcionan los domicilios por WhatsApp?', 'Registras el pedido, asignas al domiciliario y envías un enlace por WhatsApp. El cliente ve el estado y el recorrido en el mapa, sin descargar nada.'],
  ['¿Hacen facturación electrónica ante la DIAN?', 'Sí, como adicional. Nos conectamos con un proveedor tecnológico habilitado para emitir documento equivalente POS y factura electrónica.'],
  ['¿Mis datos están seguros?', 'Cada restaurante tiene su información aislada. Solo entran las personas que tú autorices, cada una con su rol.'],
  ['¿Puedo cancelar cuando quiera?', 'Sí. No hay permanencia. Puedes cambiar de plan o cancelar desde tu cuenta.'],
]
const abierta = ref<number | null>(0)
</script>

<template>
  <section class="border-t border-line bg-card py-20 md:py-24">
    <div class="wrap">
      <h2 class="text-[clamp(1.8rem,3.6vw,2.6rem)] font-extrabold">Sazón en 30 segundos</h2>
      <dl class="mt-8 grid gap-x-12 md:grid-cols-2">
        <div v-for="r in resumen" :key="r[0]" class="border-t border-line py-5">
          <dt class="eyebrow text-hoja">{{ r[0] }}</dt>
          <dd class="mt-2 leading-relaxed text-ink/80">{{ r[1] }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <section id="preguntas" class="py-20 md:py-28">
    <div class="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <p class="eyebrow text-guayaba">Preguntas frecuentes</p>
        <h2 class="mt-3 text-[clamp(2rem,4.4vw,3.2rem)] font-extrabold leading-[1.03]">Lo que nos preguntan antes de empezar.</h2>
        <p class="mt-4 text-muted">¿No está tu pregunta? Escríbenos por WhatsApp y te respondemos el mismo día.</p>
      </div>
      <div class="flex min-w-0 flex-col gap-3">
        <div v-for="(f, i) in faqs" :key="f[0]" class="rounded-2xl border border-line bg-card">
          <button :id="'faq-' + i" class="flex w-full items-center justify-between gap-4 p-5 text-left font-bold" :aria-expanded="abierta === i" @click="abierta = abierta === i ? null : i">
            {{ f[0] }}
            <span class="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-paper transition" :class="abierta === i ? 'rotate-45' : ''">+</span>
          </button>
          <p v-if="abierta === i" class="px-5 pb-5 leading-relaxed text-muted">{{ f[1] }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
