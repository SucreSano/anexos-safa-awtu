import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const root = fileURLToPath(new URL('.', import.meta.url))
const anexosDir = path.join(root, 'public', 'anexos')
const VIRTUAL_ID = 'virtual:anexos-manifest'
const RESOLVED_ID = '\0' + VIRTUAL_ID

function leerCatalogo() {
  const metaPath = path.join(anexosDir, 'catalog.json')
  let meta = { anexos: [] }
  try {
    meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'))
  } catch {
    meta = { anexos: [] }
  }
  const archivos = fs.existsSync(anexosDir)
    ? fs
        .readdirSync(anexosDir)
        .filter((archivo) => archivo.toLowerCase().endsWith('.pdf'))
        .sort((a, b) => a.localeCompare(b, 'es'))
    : []

  const anexos = archivos.map((archivo) => {
    const info = (meta.anexos || []).find((item) => item.file === archivo) || {}
    const id = info.id || archivo.replace(/\.pdf$/i, '')
    const titulo =
      info.titulo ||
      archivo
        .replace(/\.pdf$/i, '')
        .replace(/[-_]+/g, ' ')
        .replace(/\b\w/g, (letra) => letra.toUpperCase())
    return {
      id,
      file: archivo,
      titulo,
      categoria: info.categoria || 'General',
      anio: Number(info.anio) || 0,
      descripcion: info.descripcion || 'Documento disponible en el repositorio digital.',
      etiquetas: Array.isArray(info.etiquetas) ? info.etiquetas : [],
      autor: info.autor || 'Equipo Safa Awtu',
      demo: info.demo === true || meta.demo === true
    }
  })

  return { anexos, demo: meta.demo === true, generado: new Date().toISOString() }
}

function pluginAnexos() {
  let datos = leerCatalogo()
  return {
    name: 'safa-awtu-anexos',
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID
      return null
    },
    load(id) {
      if (id === RESOLVED_ID) return `export default ${JSON.stringify(datos)}`
      return null
    },
    buildStart() {
      datos = leerCatalogo()
    },
    configureServer(server) {
      server.watcher.add(anexosDir)
      const refrescar = (archivo) => {
        if (!archivo.includes('anexos')) return
        datos = leerCatalogo()
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.on('add', refrescar)
      server.watcher.on('unlink', refrescar)
      server.watcher.on('change', refrescar)
    }
  }
}

export default defineConfig({
  base: './',
  plugins: [vue(), pluginAnexos()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets'
  },
  test: {
    environment: 'jsdom',
    globals: true,
    include: ['tests/**/*.spec.js'],
    css: false,
    testTimeout: 20000,
    hookTimeout: 20000,
    maxWorkers: 1
  }
})
