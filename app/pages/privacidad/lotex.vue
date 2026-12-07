<script setup lang="ts">
useSeoMeta({
  title: 'Política de Privacidad de LoteX | Josue Israel Vásquez',
  description: 'Política de Privacidad oficial de la aplicación móvil LoteX. Arquitectura Offline-First, almacenamiento local SQLite/Room y cero recopilación de datos.',
  ogTitle: 'Política de Privacidad de LoteX',
  ogDescription: 'LoteX opera 100% offline-first sin transmisión de datos, sin analíticas de terceros y sin cuentas remotas.',
  ogUrl: 'https://portafolio-israelmerlyn.netlify.app/privacidad/lotex',
})

useHead({
  link: [
    { rel: 'canonical', href: 'https://portafolio-israelmerlyn.netlify.app/privacidad/lotex' }
  ]
})
</script>

<template>
  <section class="pt-32 pb-20 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
    <div class="max-w-4xl mx-auto px-6 space-y-10">

      <!-- Navegación de regreso -->
      <div>
        <NuxtLink
          to="/"
          class="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          <Icon name="material-symbols:arrow-back" size="16" />
          Volver al Portafolio
        </NuxtLink>
      </div>

      <!-- Encabezado -->
      <header class="space-y-4 pb-8 border-b border-zinc-200 dark:border-zinc-800">
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold tracking-wider uppercase bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-300 dark:border-zinc-800">
          <Icon name="material-symbols:shield" size="14" class="text-emerald-600 dark:text-emerald-500" />
          Documento Legal · Aplicación Móvil
        </div>

        <h1 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50">
          Política de Privacidad de <span class="text-blue-600 dark:text-blue-500">LoteX</span>
        </h1>

        <p class="text-xs sm:text-sm font-mono text-zinc-500 dark:text-zinc-400">
          Última actualización: 7 de diciembre de 2026
        </p>

        <p class="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed pt-2">
          La presente Política de Privacidad describe cómo <strong class="font-semibold text-zinc-900 dark:text-zinc-100">LoteX</strong> (en adelante, "la Aplicación"), desarrollada por <strong class="font-semibold text-zinc-900 dark:text-zinc-100">Josue Israel Vasquez Martinez</strong> (en adelante, "el Desarrollador"), gestiona la información y protege la privacidad de los usuarios.
        </p>
      </header>

      <!-- Cuerpo de la Política -->
      <article class="space-y-6">

        <!-- 1 -->
        <div class="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Icon name="material-symbols:database" size="18" />
            </div>
            <h2 class="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
              1. Filosofía Offline-First y Almacenamiento Local
            </h2>
          </div>
          <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            LoteX está diseñada bajo una arquitectura estrictamente local e independiente (offline-first). Todas las operaciones, registros contables, gestión de lotes de equipos tecnológicos, balances de compra/venta, deudas a proveedores y finanzas personales residen única y exclusivamente en el almacenamiento interno privado del dispositivo del usuario (mediante bases de datos locales SQLite / Room Database).
          </p>
        </div>

        <!-- 2 -->
        <div class="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-emerald-600 dark:text-emerald-500 shrink-0">
              <Icon name="material-symbols:verified" size="18" />
            </div>
            <h2 class="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
              2. Recopilación y Transmisión de Datos
            </h2>
          </div>
          <ul class="space-y-3 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <li>
              <strong class="font-bold text-zinc-900 dark:text-zinc-100">Cero recopilación de datos:</strong> La Aplicación no recopila, no transmite, no sincroniza ni almacena ningún tipo de información personal, sensible, contable o financiera en servidores externos ni servicios de computación en la nube.
            </li>
            <li>
              <strong class="font-bold text-zinc-900 dark:text-zinc-100">Sin analíticas ni rastreo:</strong> LoteX no integra librerías de seguimiento, herramientas de publicidad ni SDKs de terceros para telemetría o análisis de comportamiento.
            </li>
            <li>
              <strong class="font-bold text-zinc-900 dark:text-zinc-100">Sin creación de cuentas:</strong> El uso de la Aplicación no requiere registro previo, autenticación remota ni cesión de credenciales o correos electrónicos.
            </li>
          </ul>
        </div>

        <!-- 3 -->
        <div class="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Icon name="material-symbols:description" size="18" />
            </div>
            <h2 class="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
              3. Permisos del Dispositivo y Exportación de Documentos
            </h2>
          </div>
          <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Para la generación y exportación de recibos o reportes en formato PDF, la Aplicación utiliza componentes seguros del sistema operativo (FileProvider). Estos archivos se procesan de forma temporal dentro de la memoria privada asignada a la aplicación en el dispositivo y solo se comparten con aplicaciones de terceros (por ejemplo, clientes de mensajería o correo) si el usuario ejecuta explícitamente dicha acción. La Aplicación no solicita ni requiere permisos invasivos de acceso total al almacenamiento externo.
          </p>
        </div>

        <!-- 4 -->
        <div class="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Icon name="material-symbols:lock" size="18" />
            </div>
            <h2 class="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
              4. Seguridad de la Información
            </h2>
          </div>
          <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Dado que los datos no abandonan el dispositivo del usuario, la seguridad e integridad de la información contable y financiera depende directamente de las configuraciones y medidas de protección que el usuario mantenga en su propio teléfono móvil (patrones de bloqueo, biometría y cifrado de disco del sistema operativo Android). El Desarrollador no tiene acceso técnico a la información procesada ni a los respaldos locales del usuario.
          </p>
        </div>

        <!-- 5 -->
        <div class="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-3">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Icon name="material-symbols:update" size="18" />
            </div>
            <h2 class="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
              5. Modificaciones a la Política
            </h2>
          </div>
          <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            El Desarrollador se reserva el derecho de actualizar esta Política de Privacidad para reflejar futuras mejoras técnicas o cambios normativos. Cualquier modificación sustancial se notificará mediante una actualización directa en esta misma página web y dentro de las notas de versión de la aplicación.
          </p>
        </div>

        <!-- 6 -->
        <div class="p-6 sm:p-8 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 space-y-4">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
              <Icon name="material-symbols:mail" size="18" />
            </div>
            <h2 class="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-100">
              6. Información de Contacto
            </h2>
          </div>
          <p class="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Para resolver dudas, aclaraciones técnicas o consultas sobre el funcionamiento de LoteX y el manejo de datos locales, el usuario puede comunicarse al siguiente canal oficial:
          </p>
          <div class="pt-2 flex flex-col sm:flex-row gap-4 text-xs font-mono">
            <a
              href="mailto:isramerlyn@gmail.com"
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-blue-600 dark:text-blue-400 hover:border-blue-600 transition-colors"
            >
              <Icon name="material-symbols:mail" size="16" />
              <span>Correo de contacto: isramerlyn@gmail.com</span>
            </a>
            <div class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300">
              <Icon name="material-symbols:location-on" size="16" />
              <span>Ubicación: Oaxaca, México.</span>
            </div>
          </div>
        </div>

      </article>
    </div>
  </section>
</template>
