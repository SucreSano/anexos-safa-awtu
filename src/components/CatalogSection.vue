<script setup>
import { computed, ref } from 'vue'
import { useCatalogStore } from '../stores/catalog'
import { useHistoryStore } from '../stores/history'
import { useUiStore } from '../stores/ui'
import { pluralizar } from '../utils/format'
import AnexoCard from './AnexoCard.vue'
import DemoNotice from './DemoNotice.vue'

const catalog = useCatalogStore()
const historial = useHistoryStore()
const ui = useUiStore()

const ordenes = [
  { valor: 'relevancia', texto: 'Relevancia' },
  { valor: 'titulo-asc', texto: 'Título (A–Z)' },
  { valor: 'titulo-desc', texto: 'Título (Z–A)' },
  { valor: 'anio-desc', texto: 'Año (más reciente)' },
  { valor: 'anio-asc', texto: 'Año (más antiguo)' }
]

const campoBusqueda = ref(null)

const resumen = computed(() => {
  const total = catalog.total
  const mostrados = catalog.cantidadResultados
  if (!catalog.hayFiltros) return `Mostrando los ${total} anexos del repositorio.`
  return `Mostrando ${mostrados} de ${total} anexos.`
})

function registrarBusqueda() {
  historial.registrarBusqueda(catalog.busqueda)
}

function limpiar() {
  catalog.limpiarFiltros()
  ui.notificar('Filtros restablecidos', 'ok')
  if (campoBusqueda.value) campoBusqueda.value.focus()
}
</script>

<template>
  <section class="seccion container" aria-labelledby="titulo-catalogo">
    <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-3">
      <div>
        <p class="etiqueta-tecnica mb-1">Repositorio</p>
        <h2 id="titulo-catalogo" class="seccion-titulo">Catálogo de anexos</h2>
        <p class="seccion-descripcion">Busca por título, tema, etiqueta o año académico.</p>
      </div>
      <span class="resultado-info" aria-live="polite">
        <strong>{{ pluralizar(catalog.cantidadResultados, 'resultado', 'resultados') }}</strong>
      </span>
    </div>

    <DemoNotice class="mb-3" />

    <div class="panel-filtros mb-4">
      <form role="search" @submit.prevent="registrarBusqueda">
        <div class="row g-3 align-items-center">
          <div class="col-12 col-lg-6">
            <div class="buscador">
              <i class="bi bi-search" aria-hidden="true"></i>
              <label for="busqueda-catalogo" class="visually-hidden">Buscar en el catálogo</label>
              <input
                id="busqueda-catalogo"
                ref="campoBusqueda"
                v-model="catalog.busqueda"
                type="search"
                class="form-control"
                placeholder="Buscar por palabra clave…"
                autocomplete="off"
                @change="registrarBusqueda"
              />
              <button
                v-if="catalog.busqueda"
                type="button"
                class="btn btn-sutil btn-sm limpiar"
                aria-label="Limpiar búsqueda"
                @click="catalog.busqueda = ''"
              >
                <i class="bi bi-x-lg" aria-hidden="true"></i>
              </button>
            </div>
          </div>

          <div class="col-6 col-lg-2">
            <label for="filtro-anio" class="form-label small texto-suave mb-1">Año</label>
            <select id="filtro-anio" v-model="catalog.anio" class="form-select">
              <option value="todos">Todos</option>
              <option v-for="valor in catalog.anios" :key="valor" :value="String(valor)">
                {{ valor }}
              </option>
            </select>
          </div>

          <div class="col-6 col-lg-4">
            <label for="filtro-orden" class="form-label small texto-suave mb-1">Ordenar por</label>
            <select id="filtro-orden" v-model="catalog.orden" class="form-select">
              <option v-for="opcion in ordenes" :key="opcion.valor" :value="opcion.valor">
                {{ opcion.texto }}
              </option>
            </select>
          </div>
        </div>

        <div class="chips mt-3" role="group" aria-label="Filtrar por categoría">
          <button
            type="button"
            class="chip"
            :class="{ activo: catalog.categoria === 'todas' }"
            :aria-pressed="catalog.categoria === 'todas'"
            @click="catalog.categoria = 'todas'"
          >
            Todas <span class="badge-mini">{{ catalog.total }}</span>
          </button>
          <button
            v-for="categoria in catalog.categorias"
            :key="categoria.nombre"
            type="button"
            class="chip"
            :class="{ activo: catalog.categoria === categoria.nombre }"
            :aria-pressed="catalog.categoria === categoria.nombre"
            @click="catalog.categoria = categoria.nombre"
          >
            {{ categoria.nombre }} <span class="badge-mini">{{ categoria.cantidad }}</span>
          </button>
        </div>

        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3">
          <span class="resultado-info">{{ resumen }}</span>
          <button v-if="catalog.hayFiltros" type="button" class="btn btn-sutil btn-sm" @click="limpiar">
            <i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>Limpiar filtros
          </button>
        </div>
      </form>
    </div>

    <div v-if="catalog.resultados.length" class="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">
      <div v-for="anexo in catalog.resultados" :key="anexo.id" class="col">
        <AnexoCard :anexo="anexo" />
      </div>
    </div>

    <div v-else class="estado-vacio">
      <i class="bi bi-search icono d-block mb-2" aria-hidden="true"></i>
      <h3 class="h5 mb-2">No encontramos anexos con esos criterios</h3>
      <p class="texto-suave mb-3">
        Prueba con otra palabra clave o restablece los filtros para ver todo el catálogo.
      </p>
      <button type="button" class="btn btn-contorno" @click="limpiar">
        <i class="bi bi-arrow-counterclockwise me-2" aria-hidden="true"></i>Restablecer filtros
      </button>
    </div>
  </section>
</template>
