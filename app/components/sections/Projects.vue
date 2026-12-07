<script setup lang="ts">
import { ref, computed } from 'vue'
import { useResume } from '~/composable/useResume'
import type { ProjectItem } from '~/type/resume'

const { featuredProjects } = useResume()

const selectedCategory = ref<string>('all')
const selectedProject = ref<ProjectItem | null>(null)
const isModalOpen = ref<boolean>(false)

const categories = [
  { label: 'Todos los Proyectos', value: 'all', icon: 'material-symbols:grid-view' },
  { label: 'Fullstack & Enterprise', value: 'fullstack', icon: 'material-symbols:dns' },
  { label: 'Mobile Engineering', value: 'mobile', icon: 'material-symbols:phone-android' },
  { label: 'Backend & System AI', value: 'backend', icon: 'material-symbols:terminal' },
]

const filteredProjects = computed(() => {
  if (selectedCategory.value === 'all') return featuredProjects
  if (selectedCategory.value === 'fullstack') {
    return featuredProjects.filter(p => p.category === 'fullstack' || p.category === 'SaaS B2B & GovTech')
  }
  return featuredProjects.filter(p => p.category === selectedCategory.value)
})

const openProjectModal = (project: ProjectItem) => {
  selectedProject.value = project
  isModalOpen.value = true
}

const closeProjectModal = () => {
  isModalOpen.value = false
  setTimeout(() => {
    selectedProject.value = null
  }, 300)
}
</script>

<template>
  <section id="proyectos" class="py-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
    <div class="max-w-7xl mx-auto px-6 space-y-16">
      
      <!-- Encabezado de la Sección -->
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase bg-zinc-200 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-800">
          <Icon name="material-symbols:code" size="14" />
          Arquitectura de Software & Sistemas Reales
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
          Proyectos Destacados:
          <span class="text-blue-600 dark:text-blue-500">
            Sistemas en Producción
          </span>
        </h2>
        <p class="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed font-normal">
          Arquitecturas de producción reales, inferencia de IA local Air-Gapped, aplicaciones móviles B2B multi-tenant y microservicios empresariales.
        </p>
      </div>

      <!-- Filtros por Categoria -->
      <div class="flex flex-wrap items-center justify-center gap-2.5">
        <button
          v-for="cat in categories"
          :key="cat.value"
          @click="selectedCategory = cat.value"
          class="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-xs sm:text-sm transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          :class="selectedCategory === cat.value
            ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
            : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700'"
        >
          <Icon :name="cat.icon" size="16" />
          {{ cat.label }}
        </button>
      </div>

      <!-- Grilla de Tarjetas de Proyecto -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <SectionsProjectCard
          v-for="project in filteredProjects"
          :key="project.id"
          :project="project"
          @open="openProjectModal(project)"
        />
      </div>

    </div>

    <!-- Modal Detallado con Mermaid & C4 -->
    <SectionsProjectModal
      v-if="selectedProject"
      :is-open="isModalOpen"
      :project="selectedProject"
      @close="closeProjectModal"
    />
  </section>
</template>