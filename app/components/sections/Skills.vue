<script setup lang="ts">
import { useResume } from '~/composable/useResume'
const { skillCategories } = useResume()
</script>

<template>
  <section id="habilidades" class="py-24 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
    <div class="max-w-7xl mx-auto px-6 space-y-16">
      
      <!-- Encabezado de la Sección -->
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-800">
          <Icon name="material-symbols:terminal" size="14" />
          Habilidades Estratégicas Orientadas a Solución
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
          Capacidades de
          <span class="text-blue-600 dark:text-blue-500">
            Ingeniería de Software
          </span>
        </h2>
        <p class="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed font-normal">
          Arquitectura, patrones y tecnologías organizadas por dominio operativo para garantizar resiliencia, privacidad de datos y escalabilidad en producción.
        </p>
      </div>

      <!-- Grilla de 4 Cards por Dominio Arquitectónico -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        
        <div 
          v-for="category in skillCategories" 
          :key="category.title"
          class="p-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 flex flex-col justify-between transition-colors duration-200"
        >
          <!-- Card Header -->
          <div class="space-y-3 mb-6">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-blue-50 dark:bg-zinc-800 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-200 dark:border-zinc-700">
                  <Icon :name="category.icon" size="22" />
                </div>
                <h3 class="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {{ category.title }}
                </h3>
              </div>
              <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-zinc-950 px-2 py-0.5 rounded border border-blue-200 dark:border-zinc-800">
                Producción
              </span>
            </div>

            <p class="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {{ category.domainDescription }}
            </p>
          </div>

          <!-- Skills Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <div 
              v-for="skill in category.skills" 
              :key="skill.name"
              class="flex items-center gap-2.5 p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200"
            >
              <div class="w-7 h-7 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0">
                <Icon :name="skill.icon" size="16" class="text-zinc-700 dark:text-zinc-300" />
              </div>
              <span class="font-bold text-xs tracking-tight truncate">
                {{ skill.name }}
              </span>
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>