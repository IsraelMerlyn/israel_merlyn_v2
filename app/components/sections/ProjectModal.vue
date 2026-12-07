<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ProjectItem } from '~/type/resume'

const props = defineProps<{
  isOpen: boolean
  project: ProjectItem
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const activeTab = ref<'overview' | 'architecture' | 'stack'>('overview')

// Bloquear scroll de pantalla al abrir modal
watch(() => props.isOpen, (newVal) => {
  if (import.meta.client) {
    document.body.style.overflow = newVal ? 'hidden' : ''
  }
})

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
    label: 'Open Source Repository',
    class: 'bg-blue-600 text-white border-blue-700',
    icon: 'fa6-brands:github'
  }
}
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="modal-fade">
        <div 
          v-if="isOpen" 
          class="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6 md:p-10"
        >
          <!-- Backdrop -->
          <div 
            class="absolute inset-0 bg-black/75 transition-opacity"
            @click="emit('close')"
          ></div>

          <!-- Modal Window -->
          <div 
            class="relative w-full max-w-5xl bg-white dark:bg-zinc-900 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col transform transition-all max-h-[92vh]"
          >
            
            <!-- Header del Modal -->
            <div class="p-6 md:p-8 bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
              <div class="space-y-2">
                <div class="flex items-center gap-3 flex-wrap">
                  <span 
                    class="px-2.5 py-1 text-[11px] font-mono font-bold tracking-wider rounded border flex items-center gap-1.5"
                    :class="accessBadges[project.accessType]?.class || 'bg-zinc-200 text-zinc-800 border-zinc-300'"
                  >
                    <Icon :name="accessBadges[project.accessType]?.icon || 'material-symbols:deployed-code'" size="14" />
                    {{ accessBadges[project.accessType]?.label }}
                  </span>

                  <span class="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-zinc-900 px-2.5 py-1 rounded border border-blue-200 dark:border-blue-900/40 uppercase tracking-widest">
                    {{ project.category }}
                  </span>
                </div>

                <h3 class="text-2xl md:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
                  {{ project.title }}
                </h3>
              </div>

              <!-- Botón Cierre -->
              <button 
                @click="emit('close')"
                class="w-10 h-10 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors flex items-center justify-center shrink-0 self-end md:self-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                aria-label="Cerrar modal"
              >
                <Icon name="material-symbols:close" size="20" />
              </button>
            </div>

            <!-- Navegación por Pestañas Técnicas -->
            <div class="flex border-b border-zinc-200 dark:border-zinc-800 px-6 bg-zinc-100 dark:bg-zinc-950/60 shrink-0 overflow-x-auto">
              <button 
                @click="activeTab = 'overview'"
                class="px-5 py-3.5 text-xs sm:text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                :class="activeTab === 'overview' 
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-zinc-900' 
                  : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'"
              >
                <Icon name="material-symbols:description" size="16" /> El Reto & Resumen
              </button>

              <button 
                @click="activeTab = 'architecture'"
                class="px-5 py-3.5 text-xs sm:text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                :class="activeTab === 'architecture' 
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-zinc-900' 
                  : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'"
              >
                <Icon name="material-symbols:memory" size="16" /> Arquitectura C4 & Solución
              </button>

              <button 
                @click="activeTab = 'stack'"
                class="px-5 py-3.5 text-xs sm:text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                :class="activeTab === 'stack' 
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-zinc-900' 
                  : 'border-transparent text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'"
              >
                <Icon name="material-symbols:layers" size="16" /> Stack por Capa & Impacto
              </button>
            </div>

            <!-- Contenido Dinámico por Pestaña -->
            <div class="overflow-y-auto p-6 md:p-8 flex-grow space-y-6 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200">
              
              <!-- PESTAÑA 1: OVERVIEW & PROBLEMA -->
              <div v-if="activeTab === 'overview'" class="space-y-6">
                
                <div class="space-y-2">
                  <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">Resumen Técnico de Ejecución</h4>
                  <p class="text-sm md:text-base leading-relaxed text-zinc-800 dark:text-zinc-200">
                    {{ project.description }}
                  </p>
                </div>

                <div v-if="project.problem" class="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div class="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-700 dark:text-amber-500">
                    <Icon name="material-symbols:warning" size="16" /> El Reto Técnico / Restricción de Negocio
                  </div>
                  <p class="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {{ project.problem }}
                  </p>
                </div>

                <div v-if="project.technicalChallenge" class="p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <div class="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    <Icon name="material-symbols:build" size="16" /> Restricción Operativa & Desafío Principal
                  </div>
                  <p class="text-xs sm:text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {{ project.technicalChallenge }}
                  </p>
                </div>

              </div>

              <!-- PESTAÑA 2: ARQUITECTURA C4 & MERMAID DSL -->
              <div v-else-if="activeTab === 'architecture'" class="space-y-6">
                
                <div v-if="project.architectureDecision" class="space-y-2">
                  <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">La Solución Arquitectónica & Patrones</h4>
                  <p class="text-xs sm:text-sm leading-relaxed bg-zinc-50 dark:bg-zinc-950 p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300">
                    {{ project.architectureDecision }}
                  </p>
                </div>

                <!-- Mermaid C4 DSL Viewer -->
                <div v-if="project.diagramMermaid" class="space-y-3">
                  <div class="flex items-center justify-between">
                    <h4 class="text-xs font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 flex items-center gap-2">
                      <Icon name="material-symbols:terminal" size="14" /> Diagrama de Arquitectura de Componentes
                    </h4>
                    <span class="text-[10px] font-mono text-zinc-500">Formato Estándar C4</span>
                  </div>

                  <div class="p-5 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-xs text-zinc-800 dark:text-zinc-300 overflow-x-auto">
                    <pre class="leading-relaxed whitespace-pre-wrap">{{ project.diagramMermaid }}</pre>
                  </div>
                </div>

              </div>

              <!-- PESTAÑA 3: STACK & MÉTRICAS -->
              <div v-else-if="activeTab === 'stack'" class="space-y-6">
                
                <!-- Métricas de Impacto -->
                <div v-if="project.metrics && project.metrics.length > 0" class="space-y-3">
                  <h4 class="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 font-mono uppercase">
                    <Icon name="material-symbols:verified" size="18" class="text-emerald-600 dark:text-emerald-500" />
                    Impacto en Producción & Métricas
                  </h4>
                  
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div 
                      v-for="(metric, idx) in project.metrics" 
                      :key="idx"
                      class="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1"
                    >
                      <span class="text-[10px] font-mono text-emerald-700 dark:text-emerald-500 font-bold uppercase block">
                        Métrica #{{ idx + 1 }}
                      </span>
                      <p class="text-xs font-bold text-zinc-900 dark:text-zinc-200 leading-snug">
                        {{ metric }}
                      </p>
                    </div>
                  </div>
                </div>

                <!-- Stack Agrupado por Capas Arquitectónicas -->
                <div v-if="project.stackByLayer" class="space-y-3 pt-2">
                  <h4 class="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2 font-mono uppercase">
                    <Icon name="material-symbols:layers" size="18" class="text-blue-600 dark:text-blue-500" />
                    Desglose Tecnológico por Capa
                  </h4>
                  
                  <div v-if="!Array.isArray(project.stackByLayer)" class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div v-if="project.stackByLayer.backend" class="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                      <span class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2 block">Backend & APIs</span>
                      <p class="text-xs font-mono text-zinc-800 dark:text-zinc-200">
                        {{ project.stackByLayer.backend.join(' · ') }}
                      </p>
                    </div>

                    <div v-if="project.stackByLayer.frontend" class="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                      <span class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2 block">Frontend & Web</span>
                      <p class="text-xs font-mono text-zinc-800 dark:text-zinc-200">
                        {{ project.stackByLayer.frontend.join(' · ') }}
                      </p>
                    </div>

                    <div v-if="project.stackByLayer.mobile" class="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                      <span class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2 block">Mobile Engineering</span>
                      <p class="text-xs font-mono text-zinc-800 dark:text-zinc-200">
                        {{ project.stackByLayer.mobile.join(' · ') }}
                      </p>
                    </div>

                    <div v-if="project.stackByLayer.database" class="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                      <span class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 mb-2 block">Persistencia & Bases de Datos</span>
                      <p class="text-xs font-mono text-zinc-800 dark:text-zinc-200">
                        {{ project.stackByLayer.database.join(' · ') }}
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            <!-- Footer del Modal con Links -->
            <div class="p-6 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
              <span class="text-xs font-mono text-zinc-500">
                Josue Israel Vasquez · Software Architecture
              </span>

              <div class="flex items-center gap-3 w-full sm:w-auto">
                <a 
                  v-if="project.links.repo && project.links.repo !== '#'"
                  :href="project.links.repo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-900 dark:text-zinc-100 text-xs font-bold transition-colors border border-zinc-300 dark:border-zinc-700 flex items-center justify-center gap-2"
                >
                  <Icon name="fa6-brands:github" size="16" />
                  Ver Repositorio
                </a>

                <a 
                  v-if="project.links.demo && project.links.demo !== '#'"
                  :href="project.links.demo"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-white text-xs font-bold transition-colors flex items-center justify-center gap-2"
                  :class="project.accessType === 'play_store' ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-blue-600 hover:bg-blue-700'"
                >
                  <Icon v-if="project.accessType === 'play_store'" name="fa6-brands:google-play" size="16" />
                  <Icon v-else name="material-symbols:call-made" size="16" />
                  <span>{{ project.accessType === 'play_store' ? 'Ver en Google Play Store' : 'Acceder al Sistema' }}</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: all 0.2s ease-out;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
  transform: scale(0.98);
}
</style>
