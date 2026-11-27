<script setup>
import { computed } from 'vue'
import { useCatalogStore } from '../stores/catalog'
import { useUiStore } from '../stores/ui'
import AnexoCard from './AnexoCard.vue'

const catalog = useCatalogStore()
const ui = useUiStore()

const ICONOS = {
  Seguridad: 'bi-shield-check',
  Electricidad: 'bi-lightning-charge',
  Diagnóstico: 'bi-clipboard2-pulse',
  Mantenimiento: 'bi-tools',
  Electrónica: 'bi-cpu',
  Prácticas: 'bi-journal-check',
  Glosario: 'bi-translate'
}

const recientes = computed(() =>
  [...catalog.anexos]
    .sort((a, b) => (b.anio || 0) - (a.anio || 0) || a.titulo.localeCompare(b.titulo, 'es'))
    .slice(0, 3)
)

const pasos = [
  {
    icono: 'bi-search',
    titulo: 'Busca',
    texto: 'Escribe una palabra clave o filtra por categoría y año académico.'
  },
  {
    icono: 'bi-file-earmark-pdf',
    titulo: 'Visualiza',
    texto: 'Abre el PDF en el visor integrado o en una pestaña nueva.'
  },
  {
    icono: 'bi-heart',
    titulo: 'Guarda y comparte',
    texto: 'Añade favoritos y copia un enlace directo al documento.'
  }
]

function explorarCategoria(nombre) {
  catalog.categoria = nombre
  ui.navegar('catalogo')
}
</script>

<template>
  <div class="container">
    <section class="seccion" aria-labelledby="titulo-temas">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <div>
          <p class="etiqueta-tecnica mb-1">Áreas de estudio</p>
          <h2 id="titulo-temas" class="seccion-titulo">Explora por temática</h2>
          <p class="seccion-descripcion">Cada categoría reúne los anexos relacionados del proyecto.</p>
        </div>
        <button type="button" class="btn btn-contorno btn-sm" @click="ui.navegar('catalogo')">
          Ver todo el catálogo
        </button>
      </div>

      <div class="row row-cols-2 row-cols-md-3 row-cols-xl-4 g-3">
        <div v-for="categoria in catalog.categorias" :key="categoria.nombre" class="col">
          <button
            type="button"
            class="w-100 h-100 text-start panel-filtros d-flex align-items-center gap-3 py-3"
            @click="explorarCategoria(categoria.nombre)"
          >
            <span class="anexo-icono" style="width: 44px; height: 44px; font-size: 1.15rem" aria-hidden="true">
              <i :class="`bi ${ICONOS[categoria.nombre] || 'bi-folder2-open'}`"></i>
            </span>
            <span>
              <span class="d-block fw-semibold small">{{ categoria.nombre }}</span>
              <span class="texto-suave" style="font-size: 0.75rem">
                {{ categoria.cantidad }} {{ categoria.cantidad === 1 ? 'anexo' : 'anexos' }}
              </span>
            </span>
            <i class="bi bi-arrow-right ms-auto texto-cian" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </section>

    <section class="seccion" aria-labelledby="titulo-recientes">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-4">
        <div>
          <p class="etiqueta-tecnica mb-1">Últimas incorporaciones</p>
          <h2 id="titulo-recientes" class="seccion-titulo">Anexos recientes</h2>
        </div>
        <button type="button" class="btn btn-contorno btn-sm" @click="ui.navegar('catalogo')">
          Ver más anexos
        </button>
      </div>
      <div class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
        <div v-for="anexo in recientes" :key="anexo.id" class="col">
          <AnexoCard :anexo="anexo" />
        </div>
      </div>
    </section>

    <section class="seccion" aria-labelledby="titulo-pasos">
      <div class="panel-filtros p-4">
        <div class="row g-4 align-items-center">
          <div class="col-lg-4">
            <p class="etiqueta-tecnica mb-1">Cómo funciona</p>
            <h2 id="titulo-pasos" class="seccion-titulo">Tres pasos, cero complicaciones</h2>
            <p class="seccion-descripcion mb-3">
              Sin cuentas ni servidores: tus favoritos e historial viven en tu navegador.
            </p>
            <button type="button" class="btn btn-cyan" @click="ui.alternarAsistente(true)">
              <i class="bi bi-chat-dots me-2" aria-hidden="true"></i>Preguntar al asistente
            </button>
          </div>
          <div class="col-lg-8">
            <div class="row g-3">
              <div v-for="(paso, indice) in pasos" :key="paso.titulo" class="col-md-4">
                <div class="h-100 p-3 rounded-3" style="background: var(--safa-superficie-2); border: 1px solid var(--safa-borde)">
                  <div class="d-flex align-items-center gap-2 mb-2">
                    <span class="anexo-categoria">0{{ indice + 1 }}</span>
                    <i :class="`bi ${paso.icono} texto-cian`" aria-hidden="true"></i>
                  </div>
                  <h3 class="h6 mb-1">{{ paso.titulo }}</h3>
                  <p class="texto-suave mb-0" style="font-size: 0.82rem">{{ paso.texto }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
