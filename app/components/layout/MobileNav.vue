<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const navItems = [
  { name: 'Inicio', icon: 'material-symbols:home', href: '#' },
  { name: 'Proyectos', icon: 'material-symbols:grid-view', href: '#proyectos' },
  { name: 'Skills', icon: 'material-symbols:terminal', href: '#habilidades' },
  { name: 'Experiencia', icon: 'material-symbols:work', href: '#experiencia' },
  { name: 'Contacto', icon: 'material-symbols:mail', href: '#contacto' }
]

const route = useRoute()
const activeSection = ref('#')

const scrollToSection = async (href: string) => {
  activeSection.value = href
  if (route.path !== '/') {
    await navigateTo(href === '#' ? '/' : { path: '/', hash: href })
    return
  }
  if (href === '#') {
    if (import.meta.client) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }
  const target = document.querySelector(href)
  if (target) {
    const lenis = (useNuxtApp() as any).$lenis
    if (lenis) {
      lenis.scrollTo(target, { offset: -80 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }
}

let observer: IntersectionObserver | null = null

onMounted(() => {
  if (!import.meta.client) return
  
  const sectionIds = ['proyectos', 'habilidades', 'ai-workflow', 'experiencia', 'contacto']
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean) as HTMLElement[]
  
  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        activeSection.value = `#${entry.target.id}`
      }
    })
  }, { threshold: 0.3 })

  sections.forEach(section => observer?.observe(section))
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <div class="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 pointer-events-none safe-bottom w-[calc(100%-2rem)] max-w-md mx-auto">
    <nav class="pointer-events-auto w-full bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-full px-2 py-1.5 shadow-xl overflow-x-hidden">
      <ul class="flex items-center justify-around gap-1 w-full">
        <li v-for="item in navItems" :key="item.name">
          <a 
            :href="item.href"
            @click.prevent="scrollToSection(item.href)"
            class="flex items-center gap-1 px-2.5 py-1.5 rounded-full transition-colors text-center whitespace-nowrap text-xs font-bold"
            :class="activeSection === item.href 
              ? 'text-white bg-blue-600' 
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'"
          >
            <Icon 
              :name="item.icon" 
              size="16" 
              class="shrink-0"
            />
            
            <span class="text-[11px] tracking-tight leading-none">
              {{ item.name }}
            </span>
          </a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<style scoped>
.safe-bottom {
  padding-bottom: max(env(safe-area-inset-bottom), 0px);
}
</style>