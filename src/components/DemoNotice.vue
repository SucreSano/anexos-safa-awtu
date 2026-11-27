<template>
  <div v-if="catalog.esDemo" class="aviso-demo" role="note">
    <i class="bi bi-cone-striped" aria-hidden="true"></i>
    <span>
      <strong>Catálogo de demostración.</strong> Los PDF incluidos son marcadores de posición
      generados automáticamente para probar la aplicación. Reemplace
      <code>public/anexos</code> por los documentos oficiales del proyecto.
    </span>
  </div>
</template>

<script setup>
import { useCatalogStore } from '../stores/catalog'

const catalog = useCatalogStore()
</script>
