<script setup>
import { computed } from 'vue'
import { useFavoritesStore } from '../stores/favorites'
import { useAnexoAcciones } from '../composables/useAnexoAcciones'

const props = defineProps({
  anexo: { type: Object, required: true }
})

const favoritos = useFavoritesStore()
const acciones = useAnexoAcciones()

const esFavorito = computed(() => favoritos.tiene(props.anexo.id))
const etiquetasVisibles = computed(() => (props.anexo.etiquetas || []).slice(0, 4))
</script>

<template>
  <article class="anexo-card h-100">
    <div class="anexo-portada">
      <span class="anexo-icono" aria-hidden="true">
        <i class="bi bi-file-earmark-pdf"></i>
      </span>
      <button
        type="button"
        class="btn-favorito"
        :class="{ activo: esFavorito }"
        :aria-pressed="esFavorito"
        :aria-label="esFavorito ? `Quitar ${anexo.titulo} de favoritos` : `Añadir ${anexo.titulo} a favoritos`"
        :title="esFavorito ? 'Quitar de favoritos' : 'Añadir a favoritos'"
        @click="acciones.alternarFavorito(anexo)"
      >
        <i :class="esFavorito ? 'bi bi-heart-fill' : 'bi bi-heart'" aria-hidden="true"></i>
      </button>
    </div>

    <div class="anexo-cuerpo">
      <div class="d-flex align-items-center justify-content-between gap-2">
        <span class="anexo-categoria">
          <i class="bi bi-folder2-open" aria-hidden="true"></i>{{ anexo.categoria }}
        </span>
        <span v-if="anexo.demo" class="badge-demo">Demo</span>
      </div>

      <h3 class="anexo-titulo">
        <button
          type="button"
          class="btn btn-link p-0 text-start text-decoration-none anexo-enlace"
          @click="acciones.abrir(anexo)"
        >
          {{ anexo.titulo }}
        </button>
      </h3>

      <p class="anexo-descripcion">{{ anexo.descripcion }}</p>

      <div v-if="etiquetasVisibles.length" class="anexo-etiquetas">
        <span v-for="etiqueta in etiquetasVisibles" :key="etiqueta" class="etiqueta">
          #{{ etiqueta }}
        </span>
      </div>

      <div class="anexo-pie">
        <span class="anexo-meta">
          <i class="bi bi-calendar3 me-1" aria-hidden="true"></i>{{ anexo.anio || 's/f' }}
          <span class="mx-1">·</span>PDF
        </span>
        <div class="anexo-acciones">
          <button
            type="button"
            class="btn-accion"
            title="Compartir enlace"
            aria-label="Copiar enlace para compartir"
            @click="acciones.compartir(anexo)"
          >
            <i class="bi bi-share" aria-hidden="true"></i>
          </button>
          <button
            type="button"
            class="btn-accion"
            title="Descargar PDF"
            aria-label="Descargar PDF"
            @click="acciones.descargar(anexo)"
          >
            <i class="bi bi-download" aria-hidden="true"></i>
          </button>
          <button type="button" class="btn btn-cyan btn-sm px-3 ms-1" @click="acciones.abrir(anexo)">
            Ver
          </button>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped>
.anexo-enlace {
  color: var(--safa-texto);
  font-weight: 700;
}

.anexo-enlace:hover {
  color: var(--safa-cian);
}
</style>
