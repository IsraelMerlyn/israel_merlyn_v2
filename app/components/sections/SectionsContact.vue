<script setup lang="ts">
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)
const showSuccess = ref(false)
const errorMessage = ref('')

const submitForm = async () => {
  isSubmitting.value = true
  errorMessage.value = '';
  
  try {
    const response = await $fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: {
        access_key: '60bedcba-914a-43c9-a24e-2047448edefc', 
        name: form.value.name,
        email: form.value.email,
        message: form.value.message,
        subject: `Nuevo contacto Portafolio: ${form.value.name}`,
        from_name: 'Portafolio Notificaciones'
      }
    })

    if (response.success) {
      showSuccess.value = true
      form.value = { name: '', email: '', message: '' }
      setTimeout(() => showSuccess.value = false, 5000)
    } else {
      throw new Error('La API rechazó el envío')
    }

  } catch (error: any) {
    errorMessage.value = 'Hubo un problema al enviar el mensaje. Inténtalo de nuevo o contáctame directamente por correo.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section id="contacto" class="py-24 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
    <div class="max-w-4xl mx-auto px-6 space-y-12">
      
      <div class="text-center space-y-4">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase bg-zinc-200 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-800">
          <Icon name="material-symbols:mail" size="14" />
          Contacto Profesional
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
          Iniciemos una
          <span class="text-blue-600 dark:text-blue-500">
            Conversación Técnica
          </span>
        </h2>
        <p class="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg">
          Disponible para roles de ingeniería de software, arquitectura de sistemas y consultoría técnica.
        </p>
      </div>

      <div class="bg-white dark:bg-zinc-900 p-8 md:p-12 rounded-2xl border border-zinc-200 dark:border-zinc-800">
        
        <form @submit.prevent="submitForm" class="space-y-6">
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-2">
              <label for="name" class="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Nombre Completo</label>
              <input v-model="form.name" type="text" id="name" required
                class="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 text-sm"
                placeholder="Nombre o Empresa" />
            </div>

            <div class="space-y-2">
              <label for="email" class="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Correo Electrónico</label>
              <input v-model="form.email" type="email" id="email" required
                class="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 text-sm"
                placeholder="correo@empresa.com" />
            </div>
          </div>

          <div class="space-y-2">
            <label for="message" class="text-xs font-mono font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Detalles de la Propuesta</label>
            <textarea v-model="form.message" id="message" rows="4" required
              class="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 resize-none text-sm"
              placeholder="Describe el reto técnico, stack requerido o contexto del proyecto..."></textarea>
          </div>

          <Transition name="fade">
            <p v-if="errorMessage" class="text-red-600 text-xs font-bold flex items-center gap-1.5">
              <Icon name="material-symbols:error" size="16" /> {{ errorMessage }}
            </p>
          </Transition>

          <Transition name="fade">
            <div v-if="showSuccess" class="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-xl font-bold border border-emerald-200 dark:border-emerald-800 text-xs">
              <Icon name="material-symbols:check-circle" size="18" />
              Mensaje enviado con éxito. Responderé a la brevedad posible.
            </div>
          </Transition>

          <button type="submit" :disabled="isSubmitting || showSuccess"
            class="w-full py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-bold text-sm transition-colors flex justify-center items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
            <Icon v-if="isSubmitting" name="material-symbols:progress-activity" size="18" class="animate-spin" />
            <Icon v-else-if="!showSuccess" name="material-symbols:send" size="18" />
            <span>{{ isSubmitting ? 'Enviando...' : (showSuccess ? 'Mensaje Enviado' : 'Enviar Mensaje Directo') }}</span>
          </button>

        </form>

      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>