/**
 * Genera PDF de demostración a partir de public/anexos/catalog.json.
 * Los archivos resultantes son marcadores de posición: NO son los anexos
 * oficiales del proyecto. Reemplace los PDF por los documentos reales.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const dir = path.join(root, 'public', 'anexos')
const catalogo = JSON.parse(fs.readFileSync(path.join(dir, 'catalog.json'), 'utf8'))

const esc = (texto) =>
  String(texto)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)')

function ajustar(texto, maximo) {
  const palabras = String(texto).split(/\s+/)
  const lineas = []
  let actual = ''
  for (const palabra of palabras) {
    if ((actual + ' ' + palabra).trim().length > maximo) {
      if (actual) lineas.push(actual)
      actual = palabra
    } else {
      actual = (actual + ' ' + palabra).trim()
    }
  }
  if (actual) lineas.push(actual)
  return lineas
}

function contenido(anexo) {
  const partes = []
  let y = 0

  partes.push('0.02 0.04 0.09 rg')
  partes.push('0 742 595 100 re f')
  partes.push('0.13 0.83 0.93 rg')
  partes.push('0 738 595 5 re f')

  partes.push('BT /F2 20 Tf 1 1 1 rg 1 0 0 1 56 792 Tm (' + esc('SAFA AWTU YACHAKUNAPAQ') + ') Tj ET')
  partes.push(
    'BT /F1 10 Tf 0.53 0.85 0.94 rg 1 0 0 1 56 772 Tm (' +
      esc('Repositorio digital de anexos · documento de demostración') +
      ') Tj ET'
  )

  y = 700
  for (const linea of ajustar(anexo.titulo, 52)) {
    partes.push(`BT /F2 19 Tf 0.04 0.11 0.2 rg 1 0 0 1 56 ${y} Tm (${esc(linea)}) Tj ET`)
    y -= 26
  }

  y -= 4
  partes.push('0.13 0.83 0.93 rg 56 ' + y + ' 120 3 re f')
  y -= 26

  partes.push(
    `BT /F1 10 Tf 0.25 0.3 0.38 rg 1 0 0 1 56 ${y} Tm (${esc(
      `Categoría: ${anexo.categoria}   ·   Año: ${anexo.anio}   ·   Autor: ${anexo.autor}`
    )}) Tj ET`
  )
  y -= 22

  for (const linea of ajustar(anexo.descripcion, 88)) {
    partes.push(`BT /F1 11 Tf 0.16 0.2 0.27 rg 1 0 0 1 56 ${y} Tm (${esc(linea)}) Tj ET`)
    y -= 16
  }

  y -= 14
  partes.push('0.95 0.98 1 rg 46 ' + (y - 108) + ' 503 108 re f')
  partes.push('0.13 0.83 0.93 rg 46 ' + (y - 108) + ' 5 108 re f')
  partes.push(
    `BT /F2 11 Tf 0.05 0.2 0.3 rg 1 0 0 1 64 ${y - 26} Tm (${esc('Documento de demostración')}) Tj ET`
  )
  const aviso = [
    'Este archivo es un marcador de posición generado automáticamente para',
    'probar el catálogo, la visualización y la descarga de la aplicación.',
    'No contiene información oficial del proyecto. Reemplácelo por el anexo real.'
  ]
  let yAviso = y - 46
  for (const linea of aviso) {
    partes.push(`BT /F1 9.5 Tf 0.22 0.28 0.35 rg 1 0 0 1 64 ${yAviso} Tm (${esc(linea)}) Tj ET`)
    yAviso -= 14
  }

  y -= 140
  partes.push(
    `BT /F2 12 Tf 0.04 0.11 0.2 rg 1 0 0 1 56 ${y} Tm (${esc('Contenido de referencia')}) Tj ET`
  )
  y -= 20
  const secciones = [
    '1. Objetivos y alcance del anexo.',
    '2. Conceptos técnicos y vocabulario clave.',
    '3. Procedimiento de trabajo paso a paso.',
    '4. Registro de mediciones y observaciones.',
    '5. Conclusiones y recomendaciones.'
  ]
  for (const linea of secciones) {
    partes.push(`BT /F1 10.5 Tf 0.2 0.25 0.33 rg 1 0 0 1 62 ${y} Tm (${esc(linea)}) Tj ET`)
    y -= 17
  }

  partes.push('0.85 0.89 0.94 RG 0.7 w 56 70 m 539 70 l S')
  partes.push(
    `BT /F1 8.5 Tf 0.42 0.48 0.56 rg 1 0 0 1 56 54 Tm (${esc(
      `Safa Awtu Yachakunapaq · ${anexo.file} · página 1 de 1`
    )}) Tj ET`
  )

  return partes.join('\n')
}

function crearPdf(anexo) {
  const stream = contenido(anexo)
  const longitud = Buffer.byteLength(stream, 'latin1')

  const objetos = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    `<< /Length ${longitud} >>\nstream\n${stream}\nendstream`
  ]

  let pdf = '%PDF-1.4\n%\xE2\xE3\xCF\xD3\n'
  const offsets = [0]
  objetos.forEach((objeto, indice) => {
    offsets.push(Buffer.byteLength(pdf, 'latin1'))
    pdf += `${indice + 1} 0 obj\n${objeto}\nendobj\n`
  })

  const inicioXref = Buffer.byteLength(pdf, 'latin1')
  pdf += `xref\n0 ${objetos.length + 1}\n`
  pdf += '0000000000 65535 f \n'
  for (let i = 1; i <= objetos.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }
  pdf += `trailer\n<< /Size ${objetos.length + 1} /Root 1 0 R /Info << /Title (${esc(
    anexo.titulo
  )}) /Author (${esc(anexo.autor)}) /Subject (${esc('Documento de demostración')}) >> >>\n`
  pdf += `startxref\n${inicioXref}\n%%EOF\n`

  return Buffer.from(pdf, 'latin1')
}

fs.mkdirSync(dir, { recursive: true })
let generados = 0
for (const anexo of catalogo.anexos) {
  const destino = path.join(dir, anexo.file)
  fs.writeFileSync(destino, crearPdf(anexo))
  generados += 1
  console.log(`PDF de demostración: ${anexo.file}`)
}
console.log(`${generados} archivos generados en public/anexos`)
