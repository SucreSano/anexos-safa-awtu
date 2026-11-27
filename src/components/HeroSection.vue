<script setup>
import { ref } from 'vue'
import { useUiStore } from '../stores/ui'
import { useCatalogStore } from '../stores/catalog'
import { useHistoryStore } from '../stores/history'

const ui = useUiStore()
const catalog = useCatalogStore()
const historial = useHistoryStore()

const consulta = ref('')

function buscar() {
  const texto = consulta.value.trim()
  if (!texto) {
    ui.navegar('catalogo')
    return
  }
  catalog.buscar(texto)
  historial.registrarBusqueda(texto)
  ui.navegar('catalogo')
}
</script>

<template>
  <section class="hero" aria-labelledby="titulo-hero">
    <div class="container">
      <div class="row align-items-center g-5">
        <div class="col-lg-6 animar-entrada">
          <div class="hero-insignias">
            <span class="insignia-tecnica">
              <i class="bi bi-cpu" aria-hidden="true"></i>
              Repositorio digital
            </span>
            <span class="insignia-tecnica">
              <i class="bi bi-ev-station" aria-hidden="true"></i>
              Automoción y tecnología
            </span>
          </div>

          <p class="etiqueta-tecnica mb-2">Safa Awtu Yachakunapaq</p>
          <h1 id="titulo-hero" class="hero-titulo">
            Anexos que <span class="texto-degradado">impulsan</span> el aprendizaje automotriz
          </h1>
          <p class="hero-texto">
            Consulta, filtra y descarga los documentos del proyecto en un solo lugar. Un catálogo
            claro, rápido y disponible también sin conexión una vez abierto el PDF.
          </p>

          <form class="mt-4" role="search" @submit.prevent="buscar">
            <div class="buscador">
              <i class="bi bi-search" aria-hidden="true"></i>
              <label for="busqueda-hero" class="visually-hidden">Buscar anexos</label>
              <input
                id="busqueda-hero"
                v-model="consulta"
                type="search"
                class="form-control"
                placeholder="Buscar: seguridad, batería, OBD-II…"
                autocomplete="off"
              />
            </div>
            <div class="d-flex flex-wrap gap-2 mt-3">
              <button type="submit" class="btn btn-cyan px-4">
                <i class="bi bi-search me-2" aria-hidden="true"></i>Buscar anexos
              </button>
              <button type="button" class="btn btn-contorno px-4" @click="ui.navegar('catalogo')">
                Explorar catálogo
              </button>
            </div>
          </form>
        </div>

        <div class="col-lg-6 animar-entrada-2">
          <div class="hero-auto">
            <svg viewBox="0 0 640 320" role="img" aria-label="Silueta de automóvil recorrida por circuitos eléctricos">
              <defs>
                <linearGradient id="autoRelleno" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#0e7490" stop-opacity="0.55" />
                  <stop offset="100%" stop-color="#1e3a8a" stop-opacity="0.3" />
                </linearGradient>
              </defs>

              <ellipse cx="320" cy="280" rx="250" ry="12" fill="#22d3ee" opacity="0.08" />
              <path d="M30 278 H610" stroke="#22d3ee" stroke-opacity="0.25" stroke-dasharray="3 9" />

              <path
                class="relleno-auto"
                d="M48 232 C48 210 60 196 84 190 L160 176 L216 120 C228 108 244 102 260 102 L408 102 C426 102 440 110 450 124 L492 178 L556 190 C580 195 592 210 592 230 L592 238 C592 248 585 254 575 254 L505 254 C495 254 488 247 486 238 C480 214 460 198 434 198 C408 198 388 214 382 238 C380 247 373 254 363 254 L213 254 C203 254 196 247 194 238 C188 214 168 198 142 198 C116 198 96 214 90 238 C88 247 81 254 71 254 L62 254 C53 254 48 248 48 238 Z"
              />
              <path
                class="linea-auto"
                d="M48 232 C48 210 60 196 84 190 L160 176 L216 120 C228 108 244 102 260 102 L408 102 C426 102 440 110 450 124 L492 178 L556 190 C580 195 592 210 592 230 L592 238 C592 248 585 254 575 254 L505 254 C495 254 488 247 486 238 C480 214 460 198 434 198 C408 198 388 214 382 238 C380 247 373 254 363 254 L213 254 C203 254 196 247 194 238 C188 214 168 198 142 198 C116 198 96 214 90 238 C88 247 81 254 71 254 L62 254 C53 254 48 248 48 238 Z"
              />

              <path d="M262 120 L262 172 L336 172 L336 120 Z" fill="#22d3ee" fill-opacity="0.12" stroke="#22d3ee" stroke-opacity="0.5" stroke-width="1.6" />
              <path d="M352 120 L404 120 C414 120 422 126 429 136 L458 174 L352 174 Z" fill="#22d3ee" fill-opacity="0.12" stroke="#22d3ee" stroke-opacity="0.5" stroke-width="1.6" />

              <path class="detalle" d="M120 206 H232 M254 200 H330 M356 200 H452" />
              <path class="detalle" d="M238 186 H318 M300 214 H360" />

              <circle class="chispa" cx="262" cy="186" r="3" />
              <circle class="chispa" cx="336" cy="200" r="3" />
              <circle class="chispa" cx="452" cy="206" r="3" />

              <circle cx="142" cy="240" r="34" fill="#050b16" stroke="#22d3ee" stroke-width="3" />
              <circle cx="142" cy="240" r="15" fill="none" stroke="#67e8f9" stroke-width="3" />
              <circle cx="434" cy="240" r="34" fill="#050b16" stroke="#22d3ee" stroke-width="3" />
              <circle cx="434" cy="240" r="15" fill="none" stroke="#67e8f9" stroke-width="3" />

              <path d="M566 204 L584 208" stroke="#67e8f9" stroke-width="4" stroke-linecap="round" />
              <path d="M56 202 L72 200" stroke="#fb7185" stroke-width="4" stroke-linecap="round" />
            </svg>
          </div>
        </div>
      </div>

      <div class="hero-panel animar-entrada-3">
        <div class="row g-0 text-center">
          <div class="col-4 estadistica">
            <span class="estadistica-valor">{{ catalog.total }}</span>
            <span class="estadistica-texto">Anexos PDF</span>
          </div>
          <div class="col-4 estadistica">
            <span class="estadistica-valor">{{ catalog.categorias.length }}</span>
            <span class="estadistica-texto">Categorías</span>
          </div>
          <div class="col-4 estadistica">
            <span class="estadistica-valor">{{ catalog.anios.length }}</span>
            <span class="estadistica-texto">Años académicos</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
