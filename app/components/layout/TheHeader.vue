<script setup>
import { ref, watch } from 'vue'
import { useTheme } from '~/composable/useTheme'

const isMenuOpen = ref(false)
const route = useRoute()
const { isDark, toggleTheme } = useTheme()

// Cierra el menú automáticamente si cambiamos de ruta
watch(() => route.fullPath, () => {
  isMenuOpen.value = false
})

// Bloquear el scroll del body cuando el menú está abierto
watch(isMenuOpen, (isOpen) => {
  if (import.meta.client) {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  }
})

const scrollToSection = async (id) => {
  isMenuOpen.value = false
  if (route.path !== '/') {
    await navigateTo({ path: '/', hash: id })
    return
  }
  setTimeout(() => {
    const target = document.querySelector(id)
    if (target) {
      const lenis = useNuxtApp().$lenis
      if (lenis) lenis.scrollTo(target, { offset: -80 })
      else target.scrollIntoView({ behavior: 'smooth' })
    }
  }, 300)
}
</script>

<template>
  <header class="fixed top-0 w-full z-40 transition-colors duration-200 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
    <div class="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center relative">
      
      <!-- Brand Logo / Identity -->
      <NuxtLink to="/" class="group flex items-center gap-3 relative z-50" @click="isMenuOpen = false">
        <div class="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-mono font-black text-sm">
          JI
        </div>
        <div class="flex flex-col">
          <span class="font-black text-sm sm:text-base tracking-tight text-zinc-900 dark:text-zinc-100">
            JOSUE ISRAEL
          </span>
          <span class="text-[10px] font-mono font-semibold tracking-wider uppercase text-zinc-500 dark:text-zinc-400">
            Software Engineer
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav class="hidden md:flex items-center gap-6 font-semibold text-sm text-zinc-600 dark:text-zinc-300">
        <button @click="scrollToSection('#proyectos')" class="hover:text-blue-600 dark:hover:text-white transition-colors px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg">Proyectos</button>
        <button @click="scrollToSection('#habilidades')" class="hover:text-blue-600 dark:hover:text-white transition-colors px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg">Habilidades</button>
        <button @click="scrollToSection('#experiencia')" class="hover:text-blue-600 dark:hover:text-white transition-colors px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg">Experiencia</button>
        <button @click="scrollToSection('#contacto')" class="hover:text-blue-600 dark:hover:text-white transition-colors px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg">Contacto</button>
      </nav>

      <!-- Actions & Theme Toggle -->
      <div class="hidden md:flex items-center gap-3">
        <!-- Theme Toggle Button -->
        <button 
          @click="toggleTheme"
          class="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors border border-zinc-200 dark:border-zinc-800 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          :aria-label="isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
        >
          <Icon v-if="isDark" name="material-symbols:light-mode" size="18" />
          <Icon v-else name="material-symbols:dark-mode" size="18" />
        </button>

        <button @click="scrollToSection('#contacto')" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-5 rounded-xl transition-colors text-xs uppercase tracking-wider focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
          Contacto
        </button>
      </div>

      <!-- Mobile Menu Button & Theme Toggle -->
      <div class="md:hidden flex items-center gap-2 relative z-50">
        <button 
          @click="toggleTheme"
          class="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
          :aria-label="isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
        >
          <Icon v-if="isDark" name="material-symbols:light-mode" size="18" />
          <Icon v-else name="material-symbols:dark-mode" size="18" />
        </button>

        <button @click="isMenuOpen = !isMenuOpen" aria-label="Abrir menú" class="text-zinc-900 dark:text-zinc-100 p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg">
          <Icon v-if="!isMenuOpen" name="material-symbols:menu" size="24" />
          <Icon v-else name="material-symbols:close" size="24" />
        </button>
      </div>

    </div>

    <!-- Mobile Drawer -->
    <ClientOnly>
      <Teleport to="body">
        <Transition name="fade">
          <div v-if="isMenuOpen" 
               class="fixed inset-0 z-[9999] bg-white dark:bg-zinc-950 overflow-y-auto"
               style="height: 100dvh;"> 
            <div class="flex flex-col min-h-full">
              
              <div class="h-20 px-6 flex items-center justify-between shrink-0 border-b border-zinc-200 dark:border-zinc-800">
                <span class="font-bold text-sm font-mono text-zinc-900 dark:text-zinc-100">Menú de Navegación</span>
                <button @click="isMenuOpen = false" class="p-2 text-zinc-900 dark:text-zinc-100" aria-label="Cerrar menú">
                  <Icon name="material-symbols:close" size="26" />
                </button>
              </div>

              <div class="flex-grow flex flex-col items-center justify-center gap-8 py-8 text-zinc-900 dark:text-zinc-100">
                <button @click="scrollToSection('#proyectos')" class="text-2xl font-bold tracking-tight">
                  Proyectos en Producción
                </button>
                <button @click="scrollToSection('#habilidades')" class="text-2xl font-bold tracking-tight">
                  Habilidades Estratégicas
                </button>
                <button @click="scrollToSection('#experiencia')" class="text-2xl font-bold tracking-tight">
                  Experiencia Profesional
                </button>
                <button @click="scrollToSection('#contacto')" class="text-2xl font-bold tracking-tight">
                  Contacto Directo
                </button>
              </div>

              <div class="p-8 pb-12 text-center shrink-0 border-t border-zinc-200 dark:border-zinc-800">
                 <p class="text-zinc-500 mb-4 text-xs uppercase tracking-widest font-mono">Conexión Profesional</p>
                 <div class="flex justify-center gap-8 text-zinc-700 dark:text-zinc-300">
                    <a href="https://github.com/IsraelMerlyn" target="_blank" rel="noopener noreferrer" class="hover:text-blue-600"><Icon name="fa6-brands:github" size="24" /></a>
                    <a href="https://www.linkedin.com/in/josuevasquez" target="_blank" rel="noopener noreferrer" class="hover:text-blue-600"><Icon name="fa6-brands:linkedin" size="24" /></a>
                 </div>
              </div>

            </div>
          </div>
        </Transition>
      </Teleport>
    </ClientOnly>
  </header>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>