<script setup lang="ts">
const aiPillars = [
  {
    phase: 'Fase 01',
    title: 'CLI Agéntico & Scaffolding',
    icon: 'material-symbols:terminal',
    badge: 'Gemini CLI & Claude CLI',
    description: 'Automatización en terminal con agentes CLI para diseño de interfaces de servicios, scripts de infraestructura y generación de casos de uso.'
  },
  {
    phase: 'Fase 02',
    title: 'Inferencia Local & Privacidad On-Premise',
    icon: 'material-symbols:shield',
    badge: 'Spring AI & Ollama',
    description: 'Procesamiento de documentos sensibles con Spring AI y Ollama (Gemma), aislando PII y eliminando dependencia de APIs cloud de terceros.'
  },
  {
    phase: 'Fase 03',
    title: 'Structured Outputs & Tipado Estricto',
    icon: 'material-symbols:code',
    badge: 'BeanOutputConverter',
    description: 'Eliminación de alucinaciones mediante BeanOutputConverter y esquemas JSON estrictos consumibles por APIs empresariales.'
  },
  {
    phase: 'Fase 04',
    title: 'Testing Asistido & Human-in-the-Loop',
    icon: 'material-symbols:check-circle',
    badge: 'JUnit 5 & Vitest QA',
    description: 'Síntesis acelerada de pruebas unitarias y de integración; cero código a producción sin tipado estricto y revisión técnica manual.'
  }
]
</script>

<template>
  <section id="ai-workflow" class="py-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
    <div class="max-w-7xl mx-auto px-6 space-y-16">
      
      <!-- Encabezado de la Sección -->
      <div class="text-center max-w-3xl mx-auto space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider bg-zinc-200 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-800">
          <Icon name="material-symbols:terminal" size="14" />
          Metodología de Desarrollo con IA
        </div>
        
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
          Flujo Agéntico &
          <span class="text-blue-600 dark:text-blue-500">
            Gobernanza Técnica
          </span>
        </h2>
        
        <p class="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed font-normal">
          Integración de LLMs locales y CLI agénticos en el ciclo de vida del software, garantizando privacidad On-Premise, cero alucinaciones y cumplimiento de arquitectura.
        </p>
      </div>

      <!-- Grilla de los 4 Pilares del Flujo Agéntico -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          v-for="pillar in aiPillars" 
          :key="pillar.title"
          class="p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between transition-colors"
        >
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">{{ pillar.phase }}</span>
              <div class="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
                <Icon :name="pillar.icon" size="20" />
              </div>
            </div>

            <h3 class="text-base font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
              {{ pillar.title }}
            </h3>

            <p class="text-zinc-600 dark:text-zinc-400 text-xs leading-relaxed font-normal">
              {{ pillar.description }}
            </p>
          </div>

          <div class="pt-4 border-t border-zinc-200 dark:border-zinc-800 mt-6">
            <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-950 px-2.5 py-1 rounded border border-zinc-200 dark:border-zinc-800">
              {{ pillar.badge }}
            </span>
          </div>
        </div>
      </div>

      <!-- Banner de Filosofía de Ingeniería con IA -->
      <div class="p-8 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 flex flex-col md:flex-row items-center justify-between gap-6">
        <div class="space-y-2 text-center md:text-left">
          <span class="text-xs font-mono font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400">Filosofía de Ingeniería</span>
          <h4 class="text-xl sm:text-2xl font-black tracking-tight">
            "AI amplifies my engineering velocity; it never replaces my technical judgment."
          </h4>
          <p class="text-xs text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            Formador de docentes en el TecNM en la adopción estructurada de agentes de IA dentro del ciclo de desarrollo ágil de software.
          </p>
        </div>

        <div class="shrink-0">
          <UiBaseButton variant="primary" to="#contacto" class="text-xs py-3 px-6">
            Contactar
            <Icon name="material-symbols:arrow-forward" size="14" class="ml-1" />
          </UiBaseButton>
        </div>
      </div>

    </div>
  </section>
</template>
