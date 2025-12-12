const BASE = 'https://674c84c054e1fca9290cd05f.mockapi.io/api/examen/empleado'

export async function fetchEmployees() {
  const res = await fetch(BASE)
  if (!res.ok) throw new Error('No se pudieron cargar los empleados')
  return res.json()
}

export async function createEmployee(data) {
  const res = await fetch(BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Error creando empleado')
  return res.json()
}
