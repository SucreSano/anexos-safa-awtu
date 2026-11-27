<script setup>
import { useUiStore } from '../stores/ui'

const ui = useUiStore()

const enlaces = [
  { id: 'inicio', texto: 'Inicio' },
  { id: 'catalogo', texto: 'Catálogo de anexos' },
  { id: 'favoritos', texto: 'Favoritos' },
  { id: 'historial', texto: 'Historial' }
]
</script>

<template>
  <footer class="pie">
    <div class="container">
      <div class="row g-4">
        <div class="col-lg-5">
          <div class="marca mb-2">
            <span class="marca-icono" aria-hidden="true"><i class="bi bi-car-front-fill"></i></span>
            <span>
              Safa Awtu
              <span class="marca-sub">Yachakunapaq</span>
            </span>
          </div>
          <p class="texto-suave small mb-3" style="max-width: 28rem">
            Repositorio digital de anexos del proyecto Safa Awtu Yachakunapaq. Catálogo estático,
            sin servidores ni bases de datos: toda la información viaja con el sitio.
          </p>
          <div class="d-flex flex-wrap gap-2">
            <span class="insignia-tecnica"><i class="bi bi-bootstrap-fill" aria-hidden="true"></i>Bootstrap 5</span>
            <span class="insignia-tecnica"><i class="bi bi-hexagon-fill" aria-hidden="true"></i>Vue 3</span>
            <span class="insignia-tecnica"><i class="bi bi-diagram-3" aria-hidden="true"></i>Pinia</span>
            <span class="insignia-tecnica"><i class="bi bi-lightning-charge" aria-hidden="true"></i>Vite</span>
          </div>
        </div>

        <div class="col-6 col-lg-3">
          <p class="pie-titulo">Navegación</p>
          <button
            v-for="enlace in enlaces"
            :key="enlace.id"
            type="button"
            class="pie-enlace"
            @click="ui.navegar(enlace.id)"
          >
            {{ enlace.texto }}
          </button>
        </div>

        <div class="col-6 col-lg-4">
          <p class="pie-titulo">Estado del repositorio</p>
          <p class="texto-suave small mb-2">
            <i class="bi bi-check-circle texto-cian me-1" aria-hidden="true"></i>
            Publicación preparada para GitHub Pages con rutas relativas.
          </p>
          <p class="texto-suave small mb-0">
            <i class="bi bi-info-circle texto-cian me-1" aria-hidden="true"></i>
            Los PDF de demostración deben sustituirse por los anexos oficiales antes de publicar.
          </p>
        </div>
      </div>

      <hr class="my-4" style="border-color: var(--safa-borde)" />

      <div class="d-flex flex-wrap justify-content-between gap-2">
        <p class="small texto-suave mb-0">
          © 2026 Safa Awtu Yachakunapaq · Proyecto educativo
        </p>
        <p class="small texto-suave mb-0">
          Hecho con Bootstrap 5, Vue 3, Pinia y Vite
        </p>
      </div>
    </div>
  </footer>
</template>
