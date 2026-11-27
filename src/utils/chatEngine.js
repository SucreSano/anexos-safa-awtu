import { normalizar, palabrasClave, filtrarAnexos } from './search'

const SUGERENCIAS = ['seguridad', 'electricidad', 'diagnóstico', 'mantenimiento']

const esSaludo = (texto) => /^(hola|holi|buenas|buenos dias|buenas tardes|buenas noches|hey|que tal)\b/.test(texto)
const esAyuda = (texto) =>
  /(ayuda|como funciona|que puedes hacer|que sabes hacer|comandos|instrucciones)/.test(texto)
const esAgradecimiento = (texto) => /(gracias|muchas gracias|te agradezco)/.test(texto)
const pideFavoritos = (texto) => /(favorito|favoritos|guardados|marcados)/.test(texto)
const pideHistorial = (texto) => /(historial|recientes|ultimos|ultimas|consultado|visto)/.test(texto)
const pideCategorias = (texto) => /(categoria|categorias|temas|areas|materias)/.test(texto)

function respuesta(texto, anexos = [], sugerencias = SUGERENCIAS) {
  return { texto, anexos, sugerencias }
}

export function responderChat(mensaje, contexto = {}) {
  const { anexos = [], favoritos = [], historial = [], categorias = [] } = contexto
  const original = String(mensaje ?? '').trim()

  if (!original) {
    return respuesta(
      'Escribe una palabra clave y buscaré en el catálogo de anexos. Por ejemplo: seguridad, batería, sensores u OBD-II.',
      [],
      SUGERENCIAS
    )
  }

  const texto = normalizar(original)

  if (esAgradecimiento(texto)) {
    return respuesta('¡De nada! Sigo aquí si necesitas localizar otro anexo.', [], SUGERENCIAS)
  }

  if (esSaludo(texto) && palabrasClave(texto).length <= 3) {
    return respuesta(
      '¡Hola! Soy el asistente local de Safa Awtu. Puedo buscar anexos por palabras clave, mostrar tus favoritos o revisar tu historial. No uso inteligencia artificial: solo consulto el catálogo del sitio.',
      [],
      SUGERENCIAS
    )
  }

  if (esAyuda(texto)) {
    return respuesta(
      'Prueba con temas como «seguridad», «circuito de carga» o «sensores». También puedes escribir «favoritos», «historial» o «categorías». Toca un resultado para abrir el PDF.',
      [],
      SUGERENCIAS
    )
  }

  if (pideFavoritos(texto)) {
    const docs = anexos.filter((anexo) => favoritos.includes(anexo.id))
    if (!docs.length) {
      return respuesta(
        'Todavía no tienes favoritos. Abre un anexo y usa el botón de corazón para guardarlo.',
        [],
        SUGERENCIAS
      )
    }
    return respuesta(
      `Tienes ${docs.length} ${docs.length === 1 ? 'anexo guardado' : 'anexos guardados'} en favoritos:`,
      docs.slice(0, 5).map((anexo) => anexo.id),
      SUGERENCIAS
    )
  }

  if (pideHistorial(texto)) {
    if (!historial.length) {
      return respuesta('Tu historial está vacío por ahora. Las búsquedas y los documentos abiertos se guardan aquí.', [], SUGERENCIAS)
    }
    return respuesta(
      'Estos son los últimos anexos que consultaste:',
      historial.slice(0, 5).map((item) => item.id).filter(Boolean),
      SUGERENCIAS
    )
  }

  if (pideCategorias(texto)) {
    return respuesta(
      categorias.length
        ? `El catálogo se organiza en estas categorías: ${categorias.join(', ')}.`
        : 'El catálogo aún no tiene categorías registradas.',
      [],
      categorias.slice(0, 4)
    )
  }

  const resultados = filtrarAnexos(anexos, { consulta: original, orden: 'relevancia' })

  if (!resultados.length) {
    return respuesta(
      `No encontré anexos para «${original}». Prueba con una palabra más general, por ejemplo: seguridad, electricidad o mantenimiento.`,
      [],
      SUGERENCIAS
    )
  }

  const primeros = resultados.slice(0, 3)
  return respuesta(
    `Encontré ${resultados.length} ${resultados.length === 1 ? 'anexo relacionado' : 'anexos relacionados'}. Abre uno para ver el PDF:`,
    primeros.map((anexo) => anexo.id),
    SUGERENCIAS
  )
}
