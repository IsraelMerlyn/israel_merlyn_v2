<template>
  <footer class="bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 pt-16 pb-12 transition-colors duration-200 border-t border-zinc-200 dark:border-zinc-800">
    <div class="max-w-7xl mx-auto px-6 space-y-12">
      <div class="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        
        <div class="max-w-xl space-y-3">
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
            Construyamos sistemas de alta resiliencia y
            <span class="text-blue-600 dark:text-blue-500">
              rendimiento en producción.
            </span>
          </h2>
          <p class="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base font-normal">
            Arquitectura de software limpia (DDD/FSD), despliegue de aplicaciones móviles B2B e IA local soberana On-Premise.
          </p>
          <div class="flex flex-col sm:flex-row gap-3 justify-center md:justify-start pt-2">
            <a 
              href="mailto:isramerlyn@gmail.com" 
              class="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <Icon name="material-symbols:mail" size="16" />
              isramerlyn@gmail.com
            </a>
            <a 
              href="https://www.linkedin.com/in/josuevasquez" 
              target="_blank" 
              rel="noopener noreferrer"
              class="px-6 py-3 border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors text-xs uppercase tracking-wider flex items-center justify-center gap-2 bg-white dark:bg-zinc-900"
            >
              <Icon name="fa6-brands:linkedin" size="16" />
              Perfil en LinkedIn
            </a>
          </div>
        </div>

        <div class="flex flex-col items-center md:items-end gap-2 text-center md:text-right">
          <div class="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-mono font-bold text-lg">
            JI
          </div>
          <span class="text-zinc-600 dark:text-zinc-400 text-xs font-mono">Tlaxiaco, Oaxaca · Disposición de reubicación / Remoto</span>
          <span class="text-zinc-500 text-xs font-mono">+52 951 494 0433</span>
        </div>
      </div>

      <div class="border-t border-zinc-200 dark:border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-zinc-500">
        <p>© 2026 Josue Israel Vásquez Martínez — Software Engineer. Nuxt 3 & Tailwind CSS.</p>
        <div class="flex items-center gap-5 text-zinc-600 dark:text-zinc-400">
          <NuxtLink
            to="/privacidad/lotex"
            class="hover:text-blue-600 dark:hover:text-zinc-100 transition-colors underline underline-offset-4"
          >
            Privacidad LoteX
          </NuxtLink>
          <a href="https://github.com/IsraelMerlyn" target="_blank" rel="noopener noreferrer" aria-label="Visitar GitHub" class="hover:text-blue-600 dark:hover:text-zinc-100 transition-colors">
            <Icon name="fa6-brands:github" size="18" />
          </a>
          <a href="https://www.linkedin.com/in/josuevasquez" target="_blank" rel="noopener noreferrer" aria-label="Visitar LinkedIn" class="hover:text-blue-600 dark:hover:text-zinc-100 transition-colors">
            <Icon name="fa6-brands:linkedin" size="18" />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>