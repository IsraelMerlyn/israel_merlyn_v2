<script setup lang="ts">
import { useScrollReveal } from '~/composable/useScrollReveal'

useScrollReveal()
</script>

<template>
  <div>
    <SectionsTheHero /> 
    
    <!-- Proyectos Destacados (PREDICOPS Enterprise, fschool, SIMTLAX) -->
    <div class="reveal">
      <SectionsProjects />
    </div>

    <!-- Habilidades Estratégicas Orientadas a Solución -->
    <div class="reveal">
      <SectionsSkills />
    </div>

    <!-- Flujo Agéntico & Gobernanza Técnica -->
    <div class="reveal">
      <SectionsAiWorkflow />
    </div>

    <!-- Trayectoria Técnica & Educación -->
    <div class="reveal"> 
      <SectionsExperience /> 
    </div>

    <!-- Contacto Directo -->
    <div class="reveal">
      <SectionsContact />
    </div>
  </div>
</template>
