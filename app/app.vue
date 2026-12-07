<script setup>
import { computed, onMounted } from 'vue'
import { useTheme } from './composable/useTheme'

const { isDark, initTheme } = useTheme()

onMounted(() => {
  initTheme()
})

useHead({
  htmlAttrs: {
    lang: 'es',
    class: computed(() => isDark.value ? 'dark' : '')
  },
  bodyAttrs: {
    class: 'bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 antialiased selection:bg-blue-600 selection:text-white transition-colors duration-200'
  },
  script: [
    {
      innerHTML: `(function(){try{const s=localStorage.getItem('theme');const p=window.matchMedia('(prefers-color-scheme: dark)').matches;if(s==='dark'||(!s&&p)){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`,
      type: 'text/javascript'
    },
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        'name': 'Josue Israel Vásquez Martínez',
        'alternateName': ['Israel Merlyn', 'Josue Israel Vasquez'],
        'jobTitle': 'Software Engineer',
        'url': 'https://portafolio-israelmerlyn.netlify.app',
        'sameAs': [
          'https://github.com/IsraelMerlyn',
          'https://www.linkedin.com/in/josuevasquez'
        ],
        'knowsAbout': [
          'Agentic Engineering',
          'Sovereign AI & Local LLMs',
          'Flutter & Dart',
          'Spring Boot 3',
          'Domain-Driven Design (DDD)',
          'Feature-Sliced Design (FSD)',
          'Air-Gapped Deployments',
          'Next.js & React',
          'Vue & Nuxt'
        ],
        'description': 'Software Engineer especializado en arquitectura limpia, despliegue de apps en Google Play, IA soberana On-Premise y ejecución Full-Stack.'
      })
    }
  ]
})

useSeoMeta({
  title: 'Josue Israel Vásquez | Software Engineer',
  description: 'Software Engineer enfocado en ejecución End-to-End: Flutter (Google Play), Next.js, Spring Boot 3 e IA Soberana On-Premise (RAG/Ollama).',
  ogTitle: 'Josue Israel Vásquez | Software Engineer',
  ogDescription: 'Sistemas en producción: SIMTLAX (Air-Gapped AI), fschool (Play Store B2B Multi-Tenant) y arquitecturas DDD/FSD.',
  ogImage: 'https://portafolio-israelmerlyn.netlify.app/home.png',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100 font-sans transition-colors duration-200">
    
    <LayoutTheHeader />
    
    <main class="flex-1 w-full pb-24 md:pb-0">
      <NuxtPage />
    </main>

    <LayoutTheFooter class="w-full shrink-0" />

  </div>
  <ContactModal />
  <LayoutMobileNav />
  <ClientOnly>
    <InstallPwa />
  </ClientOnly>
</template>

<style>
.blur-enter-active,
.blur-leave-active {
  transition: all 0.3s ease-out;
}

.blur-enter-from,
.blur-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>