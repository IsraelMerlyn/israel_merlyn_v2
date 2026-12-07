<script setup lang="ts">
const metrics = [
  {
    value: '0% Fuga de Datos',
    label: 'IA Soberana On-Premise',
    detail: 'Inferencia local con Ollama y Gemma en servidores físicos aislados (Air-Gapped).',
    icon: 'material-symbols:shield',
    color: 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border-zinc-300 dark:border-zinc-700'
  },
  {
    value: '1 Artefacto .aab',
    label: 'Multi-Tenant en Play Store',
    detail: 'Resolución dinámica de endpoints en runtime para clientes B2B en fschool.',
    icon: 'fa6-brands:google-play',
    color: 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border-zinc-300 dark:border-zinc-700'
  },
  {
    value: '80+ Tests & Sonar',
    label: 'Complejidad Cognitiva <= 15',
    detail: 'Arquitectura hexagonal con Spring Boot 3, Next.js 16 y PostgreSQL.',
    icon: 'material-symbols:verified',
    color: 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border-zinc-300 dark:border-zinc-700'
  },
  {
    value: '5 Ingenieros',
    label: 'Liderazgo Técnico & SDLC',
    detail: 'Coordinación de 2 células, pipelines agénticos CLI y revisión de código.',
    icon: 'material-symbols:hub',
    color: 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border-zinc-300 dark:border-zinc-700'
  }
]

const architecturePills = [
  'Domain-Driven Design (DDD)',
  'Feature-Sliced Design (FSD)',
  'IA Soberana (RAG / Ollama)',
  'Air-Gapped On-Premise',
  'Multi-Tenant Mobile',
  'Clean Architecture'
]
</script>

<template>
  <section class="min-h-screen flex items-center justify-center pt-28 pb-16 relative bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
    <div class="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center relative z-10">
      
      <!-- Columna Izquierda: Mensaje Ejecutivo & Posicionamiento -->
      <div class="lg:col-span-7 space-y-8 text-center lg:text-left">
        
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-800">
          <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
          Software Engineer · Air-Gapped & Mobile Production
        </div>
        
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight text-zinc-900 dark:text-zinc-50">
          Arquitectura de Software y Sistemas de Producción:
          <span class="text-blue-600 dark:text-blue-500">
            IA Soberana, Multi-Tenant Mobile y Sistemas Críticos.
          </span>
        </h1>
        
        <p class="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
          Software Engineer enfocado en ejecución End-to-End: desde el diseño arquitectónico hexagonal (DDD, Clean Architecture, FSD) hasta el despliegue On-Premise y en Google Play Store. Especialista en IA local sin fuga de datos (RAG + Ollama), arquitecturas móviles B2B en Flutter y aceleración mediante Agentic Engineering con riguroso control de calidad.
        </p>
        
        <!-- Acciones Principales -->
        <div class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2">
          <UiBaseButton variant="primary" to="#proyectos" class="w-full sm:w-auto text-base py-3.5 px-8">
            Ver Proyectos en Producción
            <Icon name="material-symbols:arrow-forward" size="18" class="ml-1" />
          </UiBaseButton>
          <UiBaseButton variant="outline" to="#experiencia" class="w-full sm:w-auto text-base py-3.5 px-8">
            Trayectoria Técnica
            <Icon name="material-symbols:work" size="18" class="ml-1" />
          </UiBaseButton>
        </div>

        <!-- Badges Arquitectónicos Inferiores -->
        <div class="pt-4">
          <p class="text-xs font-mono font-bold text-zinc-500 dark:text-zinc-500 uppercase tracking-widest mb-3">
            Enfoque & Arquitectura de Software
          </p>
          <div class="flex flex-wrap gap-2 justify-center lg:justify-start">
            <span 
              v-for="pill in architecturePills" 
              :key="pill"
              class="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800"
            >
              {{ pill }}
            </span>
          </div>
        </div>

      </div>

      <!-- Columna Derecha: Panel Ejecutivo de Métricas e Impacto Reales -->
      <div class="lg:col-span-5 relative mt-4 lg:mt-0">
        
        <div class="bg-zinc-50 dark:bg-zinc-900 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-6">
          
          <div class="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
            <div>
              <h2 class="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                <Icon name="material-symbols:terminal" class="text-blue-600 dark:text-blue-500" size="20" />
                Métricas de Impacto Directo
              </h2>
              <p class="text-xs text-zinc-500 dark:text-zinc-400">Resultados verificables en producción</p>
            </div>
            <span class="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider bg-emerald-600 text-white rounded">
              En producción
            </span>
          </div>

          <!-- Grilla de KPIs -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div 
              v-for="metric in metrics" 
              :key="metric.label"
              class="p-4 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 transition-colors"
            >
              <div class="flex items-center justify-between mb-2">
                <span class="text-lg sm:text-xl font-black text-zinc-900 dark:text-zinc-100">
                  {{ metric.value }}
                </span>
                <div :class="`p-2 rounded-lg border ${metric.color}`">
                  <Icon :name="metric.icon" size="18" />
                </div>
              </div>
              <p class="text-xs font-bold text-zinc-900 dark:text-zinc-200 mb-0.5">{{ metric.label }}</p>
              <p class="text-[11px] text-zinc-600 dark:text-zinc-400 leading-snug">{{ metric.detail }}</p>
            </div>
          </div>

          <!-- Banner Informativo Inferior del Panel -->
          <div class="p-4 rounded-xl bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-start gap-3">
            <Icon name="material-symbols:code" size="20" class="text-blue-600 dark:text-blue-500 shrink-0 mt-0.5" />
            <div class="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
              <span class="font-bold text-zinc-900 dark:text-zinc-100">Metodología:</span> Integración de análisis estático con SonarQube, desarrollo guiado por historias de usuario y flujos asistidos por agentes de IA bajo revisión técnica rigurosa.
            </div>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>