const form = document.querySelector('#acortar')
const output = form.querySelector('output')

form.addEventListener('submit', async (event) => {
  event.preventDefault()
  const response = await fetch('/api/acortar', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ destination: form.destination.value }),
  })
  const data = await response.json()
  output.textContent = response.ok
    ? data.url
    : data.message ?? 'No se pudo acortar el enlace.'
})
