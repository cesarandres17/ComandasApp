<script setup lang="ts">
/**
 * Retrato ilustrado provisional. Cuando haya fotos reales,
 * pasa `photo` con la URL y se muestra la foto en el mismo marco.
 */
type Hair = 'short' | 'long' | 'bun' | 'curly' | 'none'
type Hat = 'chef' | 'cap' | 'none'
type Prop = 'tablet' | 'phone' | 'none'

const props = withDefaults(
  defineProps<{
    skin?: string
    hair?: Hair
    hairColor?: string
    shirt?: string
    apron?: string | null
    hat?: Hat
    hatColor?: string
    prop?: Prop
    bg?: string
    photo?: string
    pos?: string
    alt?: string
  }>(),
  {
    skin: '#c98a62',
    hair: 'short',
    hairColor: '#2b1d16',
    shirt: '#3f7cc9',
    apron: null,
    hat: 'none',
    hatColor: '#e8553e',
    prop: 'none',
    bg: '#fdf0d3',
    alt: '',
    pos: 'center',
  },
)

function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16)
  const c = (v: number) => Math.max(0, Math.min(255, v + amt))
  const r = c(n >> 16), g = c((n >> 8) & 255), b = c(n & 255)
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
const skinShade = shade(props.skin, -22)
const shirtShade = shade(props.shirt, -18)
</script>

<template>
  <img v-if="photo" :src="photo" :alt="alt" class="h-full w-full object-cover" :style="{ objectPosition: pos }" />
  <svg v-else viewBox="0 0 200 220" preserveAspectRatio="xMidYMax slice" role="img" :aria-label="alt" class="h-full w-full">
    <rect width="200" height="220" :fill="bg" />
    <circle cx="160" cy="40" r="46" fill="#ffffff" opacity=".35" />
    <circle cx="30" cy="170" r="30" fill="#ffffff" opacity=".25" />

    <!-- pelo largo por detrás -->
    <path v-if="hair === 'long'" d="M62 90 C58 50 86 44 100 44 C118 44 142 52 138 92 L144 150 C126 156 74 156 56 150 Z" :fill="hairColor" />

    <!-- torso -->
    <path d="M28 220 C28 168 58 146 100 146 C142 146 172 168 172 220 Z" :fill="shirt" />
    <path d="M100 146 C86 146 80 150 78 156 L100 176 L122 156 C120 150 114 146 100 146 Z" :fill="shirtShade" />
    <!-- cuello -->
    <rect x="88" y="118" width="24" height="34" rx="10" :fill="skinShade" />

    <!-- delantal -->
    <g v-if="apron">
      <path d="M70 166 L130 166 L138 220 L62 220 Z" :fill="apron" />
      <path d="M74 166 L86 148 M126 166 L114 148" :stroke="apron" stroke-width="5" stroke-linecap="round" />
      <rect x="86" y="182" width="28" height="16" rx="3" fill="#000" opacity=".08" />
    </g>

    <!-- cabeza -->
    <circle cx="66" cy="100" r="8" :fill="skinShade" />
    <circle cx="134" cy="100" r="8" :fill="skinShade" />
    <ellipse cx="100" cy="96" rx="34" ry="39" :fill="skin" />

    <!-- pelo -->
    <path v-if="hair === 'short'" d="M65 94 C60 58 84 50 101 50 C122 50 142 60 135 94 C131 78 118 70 100 72 C84 72 70 78 65 94 Z" :fill="hairColor" />
    <path v-if="hair === 'long'" d="M66 92 C64 62 84 54 100 54 C118 54 136 62 134 92 C126 74 112 66 98 70 C86 72 72 80 66 92 Z" :fill="hairColor" />
    <g v-if="hair === 'bun'" :fill="hairColor">
      <circle cx="100" cy="46" r="15" />
      <path d="M65 94 C62 60 84 54 100 54 C118 54 138 60 135 94 C128 76 114 68 100 70 C86 70 72 78 65 94 Z" />
    </g>
    <g v-if="hair === 'curly'" :fill="hairColor">
      <circle cx="72" cy="74" r="13" /><circle cx="86" cy="60" r="14" /><circle cx="102" cy="56" r="15" />
      <circle cx="118" cy="60" r="14" /><circle cx="130" cy="74" r="13" /><circle cx="66" cy="88" r="9" /><circle cx="136" cy="88" r="9" />
    </g>

    <!-- gorro de chef -->
    <g v-if="hat === 'chef'">
      <circle cx="80" cy="46" r="17" fill="#fff" /><circle cx="100" cy="36" r="21" fill="#fff" /><circle cx="120" cy="46" r="17" fill="#fff" />
      <rect x="68" y="50" width="64" height="22" rx="5" fill="#fff" />
      <rect x="68" y="66" width="64" height="7" rx="3" fill="#e9e6de" />
    </g>
    <!-- gorra -->
    <g v-if="hat === 'cap'">
      <path d="M64 82 C64 56 82 50 100 50 C120 50 136 58 136 82 Z" :fill="hatColor" />
      <path d="M100 80 L150 80 C152 86 146 88 140 88 L100 86 Z" :fill="shade(hatColor, -25)" />
    </g>

    <!-- cara -->
    <circle cx="87" cy="98" r="3.4" fill="#22160f" />
    <circle cx="113" cy="98" r="3.4" fill="#22160f" />
    <path d="M82 89 Q87 86 92 89 M108 89 Q113 86 118 89" stroke="#22160f" stroke-width="2" fill="none" stroke-linecap="round" opacity=".55" />
    <path d="M89 113 Q100 123 111 113" stroke="#7a2f22" stroke-width="3" fill="none" stroke-linecap="round" />
    <circle cx="80" cy="110" r="5" fill="#e8553e" opacity=".18" />
    <circle cx="120" cy="110" r="5" fill="#e8553e" opacity=".18" />

    <!-- objetos -->
    <g v-if="prop === 'tablet'">
      <rect x="64" y="172" width="72" height="48" rx="6" fill="#1c2b36" />
      <rect x="69" y="177" width="62" height="40" rx="3" fill="#f6f5f0" />
      <rect x="73" y="181" width="16" height="12" rx="2" fill="#2f8f6b" /><rect x="92" y="181" width="16" height="12" rx="2" fill="#e8553e" /><rect x="111" y="181" width="16" height="12" rx="2" fill="#2f8f6b" />
      <rect x="73" y="197" width="16" height="12" rx="2" fill="#f4b23e" /><rect x="92" y="197" width="16" height="12" rx="2" fill="#2f8f6b" /><rect x="111" y="197" width="16" height="12" rx="2" fill="#2f8f6b" />
      <circle cx="62" cy="196" r="9" :fill="skin" /><circle cx="138" cy="196" r="9" :fill="skin" />
    </g>
    <g v-if="prop === 'phone'">
      <rect x="112" y="166" width="30" height="52" rx="6" fill="#1c2b36" />
      <rect x="115" y="171" width="24" height="40" rx="3" fill="#e2f2ea" />
      <rect x="118" y="196" width="4" height="10" fill="#2f8f6b" /><rect x="124" y="190" width="4" height="16" fill="#2f8f6b" /><rect x="130" y="184" width="4" height="22" fill="#2f8f6b" />
      <circle cx="126" cy="210" r="10" :fill="skin" />
    </g>
  </svg>
</template>
