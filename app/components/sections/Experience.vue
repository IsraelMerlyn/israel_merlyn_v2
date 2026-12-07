<script setup lang="ts">
import { ref } from 'vue'
import { useResume } from '~/composable/useResume'

const { workExperience, teachingExperience, educationHistory } = useResume()
const activeTab = ref<'dev' | 'teacher' | 'education'>('dev')

const toggleTab = (tab: 'dev' | 'teacher' | 'education') => {
  activeTab.value = tab
}
</script>

<template>
  <section id="experiencia" class="py-24 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
    <div class="max-w-6xl mx-auto px-6">
      
      <div class="text-center mb-16 space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-800">
          <Icon name="material-symbols:work" size="14" />
          Trayectoria & Liderazgo
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
          Experiencia
          <span class="text-blue-600 dark:text-blue-500">
            Profesional
          </span>
        </h2>
        <p class="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg">
          Ingeniería de software en producción y formación de talento técnico bajo estándares de arquitectura y agilidad.
        </p>
      </div>

      <div class="flex justify-center mb-12">
        <div class="bg-zinc-100 dark:bg-zinc-900 p-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-2 justify-center">
          
          <button 
            @click="toggleTab('dev')"
            class="px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            :class="activeTab === 'dev' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'"
          >
            <Icon name="material-symbols:code" size="16" />
            Software Engineering
          </button>
          
          <button 
            @click="toggleTab('teacher')"
            class="px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            :class="activeTab === 'teacher' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'"
          >
            <Icon name="material-symbols:school" size="16" />
            Docencia & Mentoría
          </button>

          <button 
            @click="toggleTab('education')"
            class="px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            :class="activeTab === 'education' 
              ? 'bg-blue-600 text-white shadow-sm' 
              : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'"
          >
            <Icon name="material-symbols:verified" size="16" />
            Formación & Certificaciones
          </button>

        </div>
      </div>

      <div class="relative min-h-[400px]">
        
        <Transition name="fade" mode="out-in">
          <!-- DEV EXPERIENCE -->
          <div v-if="activeTab === 'dev'" key="dev" class="space-y-8">
            <div 
              v-for="job in workExperience" 
              :key="job.id" 
              class="relative pl-8 border-l-2 border-zinc-200 dark:border-zinc-800"
            >
              <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-white dark:ring-zinc-950"></div>

              <div class="mb-3">
                <h3 class="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">{{ job.name }}</h3>
              </div>

              <div 
                v-for="role in job.roles" 
                :key="role.id" 
                class="mb-6 last:mb-0 bg-zinc-50 dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3"
              >
                <div class="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                  <h4 class="text-base sm:text-lg font-bold text-blue-600 dark:text-blue-400">{{ role.title }}</h4>
                  <span class="text-xs font-mono text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-950 px-3 py-1 rounded border border-zinc-200 dark:border-zinc-800">
                    {{ role.period }}
                  </span>
                </div>
                <p class="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed font-normal whitespace-pre-line">
                  {{ role.description }}
                </p>
                <div class="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <Icon name="material-symbols:terminal" size="14" class="shrink-0 text-zinc-400" />
                  <span>{{ role.techStack.join(' · ') }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- TEACHER EXPERIENCE -->
          <div v-else-if="activeTab === 'teacher'" key="teacher" class="space-y-8">
            <div 
              v-for="school in teachingExperience" 
              :key="school.id" 
              class="relative pl-8 border-l-2 border-zinc-200 dark:border-zinc-800"
            >
              <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-white dark:ring-zinc-950"></div>

              <div class="mb-3">
                <h3 class="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">{{ school.name }}</h3>
              </div>

              <div 
                v-for="role in school.roles" 
                :key="role.id" 
                class="mb-6 last:mb-0 bg-zinc-50 dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3"
              >
                <div class="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                  <h4 class="text-base sm:text-lg font-bold text-blue-600 dark:text-blue-400">{{ role.title }}</h4>
                  <span class="text-xs font-mono text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-950 px-3 py-1 rounded border border-zinc-200 dark:border-zinc-800">
                    {{ role.period }}
                  </span>
                </div>
                <p class="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed font-normal whitespace-pre-line">
                  {{ role.description }}
                </p>
                <div class="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <Icon name="material-symbols:terminal" size="14" class="shrink-0 text-zinc-400" />
                  <span>{{ role.techStack.join(' · ') }}</span>
                </div>
              </div>
            </div>
          </div>

          <!-- EDUCATION -->
          <div v-else-if="activeTab === 'education'" key="education" class="space-y-8">
            <div 
              v-for="school in educationHistory" 
              :key="school.id" 
              class="relative pl-8 border-l-2 border-zinc-200 dark:border-zinc-800"
            >
              <div class="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-600 ring-4 ring-white dark:ring-zinc-950"></div>

              <div class="mb-3">
                <h3 class="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100">{{ school.name }}</h3>
              </div>

              <div 
                v-for="role in school.roles" 
                :key="role.id" 
                class="mb-6 last:mb-0 bg-zinc-50 dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-3"
              >
                <div class="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                  <h4 class="text-base sm:text-lg font-bold text-blue-600 dark:text-blue-400">{{ role.title }}</h4>
                  <span class="text-xs font-mono text-zinc-600 dark:text-zinc-400 bg-white dark:bg-zinc-950 px-3 py-1 rounded border border-zinc-200 dark:border-zinc-800">
                    {{ role.period }}
                  </span>
                </div>
                <p class="text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm leading-relaxed font-normal whitespace-pre-line">
                  {{ role.description }}
                </p>
                <div class="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <Icon name="material-symbols:terminal" size="14" class="shrink-0 text-zinc-400" />
                  <span>{{ role.techStack.join(' · ') }}</span>
                </div>
              </div>
            </div>
          </div>
        </Transition>

      </div>
    </div>
  </section>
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