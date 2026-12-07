<script setup lang="ts">
import type { ProjectItem } from '~/type/resume'

const props = defineProps<{
  project: ProjectItem
}>()

const emit = defineEmits<{
  (e: 'open'): void
}>()

const accessBadges: Record<string, { label: string; class: string; icon: string }> = {
  enterprise_private: {
    label: 'On-Premise · Air-Gapped',
    class: 'bg-zinc-800 text-zinc-100 border-zinc-700',
    icon: 'material-symbols:shield'
  },
  play_store: {
    label: 'Google Play Store Live',
    class: 'bg-emerald-700 text-white border-emerald-800',
    icon: 'fa6-brands:google-play'
  },
  open_source: {
    label: 'Open Source',
    class: 'bg-blue-600 text-white border-blue-700',
    icon: 'fa6-brands:github'
  }
}
</script>

<template>
  <div 
    class="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between h-full transition-colors duration-200"
  >
    <!-- Card Top: Badges & Title -->
    <div class="space-y-4">
      <div class="flex items-center justify-between gap-2 flex-wrap">
        <span 
          class="px-2.5 py-1 text-[11px] font-mono font-bold tracking-wider rounded border flex items-center gap-1.5"
          :class="accessBadges[project.accessType]?.class || 'bg-zinc-200 text-zinc-800 border-zinc-300'"
        >
          <Icon :name="accessBadges[project.accessType]?.icon || 'material-symbols:deployed-code'" size="14" />
          {{ accessBadges[project.accessType]?.label }}
        </span>

        <span class="text-[11px] font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {{ project.category }}
        </span>
      </div>

      <div>
        <h3 class="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          {{ project.title }}
        </h3>
        <p class="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
          {{ project.description }}
        </p>
      </div>

      <!-- Tríada de Ingeniería: El Reto, La Solución, El Impacto -->
      <div class="space-y-3 pt-3 border-t border-zinc-200 dark:border-zinc-800 text-xs">
        
        <!-- El Reto -->
        <div v-if="project.problem || project.technicalChallenge" class="space-y-1">
          <div class="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            <Icon name="material-symbols:warning" size="14" class="text-amber-600 dark:text-amber-500" />
            <span>El Reto Técnico</span>
          </div>
          <p class="text-zinc-700 dark:text-zinc-300 leading-snug line-clamp-2">
            {{ project.problem || project.technicalChallenge }}
          </p>
        </div>

        <!-- La Solución -->
        <div v-if="project.architectureDecision || project.technicalDetail" class="space-y-1">
          <div class="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Icon name="material-symbols:memory" size="14" />
            <span>La Solución Arquitectónica</span>
          </div>
          <p class="text-zinc-700 dark:text-zinc-300 leading-snug line-clamp-2">
            {{ project.architectureDecision || project.technicalDetail }}
          </p>
        </div>

        <!-- El Impacto -->
        <div v-if="project.metrics && project.metrics.length > 0" class="space-y-1">
          <div class="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-500">
            <Icon name="material-symbols:verified" size="14" />
            <span>Impacto en Producción</span>
          </div>
          <p class="text-zinc-900 dark:text-zinc-100 font-medium leading-snug line-clamp-2">
            {{ project.metrics[0] }}
          </p>
        </div>

      </div>
    </div>

    <!-- Card Bottom: Clean Typographic Stack & Actions -->
    <div class="pt-5 mt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-4">
      
      <!-- Typographic Stack (Zero Clutter, No Rainbow Badges) -->
      <div class="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 overflow-hidden">
        <Icon name="material-symbols:terminal" size="14" class="shrink-0 text-zinc-400 dark:text-zinc-500" />
        <span class="truncate">
          {{ project.techStack.join(' · ') }}
        </span>
      </div>

      <!-- Action Buttons -->
      <div class="flex items-center gap-2">
        <button 
          @click="emit('open')"
          class="flex-1 py-2.5 px-4 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 border border-zinc-300 dark:border-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <span>Ver Arquitectura & C4</span>
          <Icon name="material-symbols:arrow-forward" size="14" />
        </button>

        <a 
          v-if="project.accessType === 'play_store' && project.links.demo && project.links.demo !== '#'"
          :href="project.links.demo"
          target="_blank"
          rel="noopener noreferrer"
          class="py-2.5 px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          aria-label="Ver en Google Play Store"
        >
          <Icon name="fa6-brands:google-play" size="14" />
          <span>Google Play</span>
        </a>

        <a 
          v-if="project.accessType === 'open_source' && project.links.repo && project.links.repo !== '#'"
          :href="project.links.repo"
          target="_blank"
          rel="noopener noreferrer"
          class="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 border border-zinc-300 dark:border-zinc-700 transition-colors flex items-center justify-center"
          aria-label="Ver Repositorio GitHub"
        >
          <Icon name="fa6-brands:github" size="16" />
        </a>
      </div>

    </div>
  </div>
</template>
