import { createServer } from 'node:http'

const API = 'https://api.url.gratis/v1'
const { URL_GRATIS_API_KEY, URL_GRATIS_PROJECT_ID } = process.env

const isHttpUrl = (value) => {
  try {
    const { protocol } = new URL(value)
    return protocol === 'http:' || protocol === 'https:'
  } catch {
    return false
  }
}

const readJson = async (req) => {
  let raw = ''
  for await (const chunk of req) raw += chunk
  try {
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

const send = (res, status, body) => {
  res.writeHead(status, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify(body))
}

async function shorten(destination) {
  const response = await fetch(`${API}/projects/${URL_GRATIS_PROJECT_ID}/links`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${URL_GRATIS_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ customDomainId: 'shre-ink', destination }),
  })
  const data = await response.json().catch(() => ({}))
  return { ok: response.ok, status: response.status, data }
}

createServer(async (req, res) => {
  if (req.method !== 'POST' || req.url !== '/api/acortar') {
    return send(res, 404, { message: 'Ruta no encontrada.' })
  }
  const { destination } = await readJson(req)
  if (!isHttpUrl(destination)) {
    return send(res, 400, { message: 'Ingresa una dirección http o https.' })
  }
  try {
    const { ok, status, data } = await shorten(destination)
    if (ok) return send(res, 201, { url: data.url })
    send(res, status === 429 ? 429 : 502, {
      message: 'No se pudo acortar en este momento.',
      error: data.error,
    })
  } catch {
    send(res, 502, { message: 'Servicio de enlaces no disponible.' })
  }
}).listen(3000)
