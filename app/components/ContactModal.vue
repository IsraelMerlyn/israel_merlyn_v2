<script setup lang="ts">
import { ref } from 'vue'
import { useContactModal } from '~/composable/useContactModal'

const { isOpen, closeContact } = useContactModal()

const form = ref({ name: '', email: '', message: '' })
const isSubmitting = ref(false)
const showSuccess = ref(false)
const errorMessage = ref('')

const submitForm = async () => {
  isSubmitting.value = true
  errorMessage.value = ''
  
  try {
    const response = await $fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: {
        access_key: '60bedcba-914a-43c9-a24e-2047448edefc', 
        name: form.value.name,
        email: form.value.email,
        message: form.value.message,
        subject: `Nuevo mensaje de Portafolio: ${form.value.name}`,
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
    errorMessage.value = 'Hubo un problema al enviar el mensaje. Inténtalo de nuevo o contáctame por correo.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="isOpen" class="fixed inset-0 z-[10000] flex items-center justify-center p-4 sm:p-6">
        
        <div class="absolute inset-0 bg-black/75 transition-opacity" @click="closeContact"></div>
        
        <div class="relative w-full max-w-xl bg-white dark:bg-zinc-900 rounded-2xl shadow-xl p-8 border border-zinc-200 dark:border-zinc-800 transform transition-all text-zinc-900 dark:text-zinc-100">
          
          <button @click="closeContact" class="absolute top-5 right-5 p-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl text-zinc-700 dark:text-zinc-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600" aria-label="Cerrar modal">
            <Icon name="material-symbols:close" size="20" />
          </button>

          <div class="text-center mb-6 mt-2 space-y-1">
            <h2 class="text-2xl font-black text-zinc-900 dark:text-zinc-50">
              Contacto <span class="text-blue-600 dark:text-blue-500">Profesional</span>
            </h2>
            <p class="text-zinc-600 dark:text-zinc-400 text-xs">Propuestas técnicas, proyectos o vacantes.</p>
          </div>

          <form @submit.prevent="submitForm" class="space-y-4">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="space-y-1.5">
                <label class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">Nombre</label>
                <input v-model="form.name" type="text" required
                  class="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 text-sm"
                  placeholder="Tu Nombre" />
              </div>
              <div class="space-y-1.5">
                <label class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">Correo</label>
                <input v-model="form.email" type="email" required
                  class="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 text-sm"
                  placeholder="correo@empresa.com" />
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="text-xs font-mono font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">Mensaje</label>
              <textarea v-model="form.message" rows="3" required
                class="w-full px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 resize-none text-sm"
                placeholder="Describe tu propuesta técnica o requerimiento..."></textarea>
            </div>

            <p v-if="errorMessage" class="text-red-600 text-xs font-bold flex items-center gap-1.5">
              <Icon name="material-symbols:error" size="16" /> {{ errorMessage }}
            </p>
            
            <div v-if="showSuccess" class="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-3.5 rounded-xl font-bold border border-emerald-200 dark:border-emerald-800 text-xs">
              <Icon name="material-symbols:check-circle" size="18" />
              Mensaje enviado con éxito.
            </div>

            <button type="submit" :disabled="isSubmitting || showSuccess"
              class="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-xl font-bold text-sm transition-colors flex justify-center items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600">
              <Icon v-if="isSubmitting" name="material-symbols:progress-activity" size="18" class="animate-spin" />
              <Icon v-else-if="!showSuccess" name="material-symbols:send" size="18" />
              <span>{{ isSubmitting ? 'Enviando...' : (showSuccess ? 'Enviado' : 'Enviar Mensaje') }}</span>
            </button>
          </form>

        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active { transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1); }
.modal-enter-from,
.modal-leave-to { opacity: 0; transform: scale(0.98); }
</style>