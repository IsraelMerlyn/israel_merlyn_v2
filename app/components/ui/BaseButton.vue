<script setup lang="ts">
const props = defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value: string) => ['primary', 'secondary', 'outline'].includes(value)
  },
  to: {
    type: String,
    default: null
  }
})

const baseClasses = "px-6 py-3 rounded-xl font-bold transition-all duration-200 ease-out active:scale-95 hover:scale-[1.02] motion-reduce:hover:scale-100 motion-reduce:active:scale-100 flex items-center justify-center gap-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-zinc-950"

const variants: Record<string, string> = {
  primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-md",
  secondary: "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-300 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-700",
  outline: "border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
}
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="[baseClasses, variants[variant]]">
    <slot />
  </NuxtLink>
  
  <button v-else :class="[baseClasses, variants[variant]]">
    <slot />
  </button>
</template>