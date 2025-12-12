import React, { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import EmployeeList from './components/EmployeeList'
import EmployeeForm from './components/EmployeeForm'
import { fetchEmployees } from './api'

export default function App() {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    try {
      const data = await fetchEmployees()
      setEmployees(data)
    } catch {
      Swal.fire({ icon: 'error', title: 'Error', text: 'No se pudieron cargar los empleados' })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  function handleAdded(newEmp) {
    setEmployees(prev => [newEmp, ...prev])
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-6">
            <h1 className="text-3xl font-extrabold text-gray-800">Examen - Gestión de empleados</h1>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <EmployeeForm onAdded={handleAdded} />

          <div>
            {loading
              ? <div className="card p-6 rounded-xl shadow">Cargando empleados...</div>
              : <EmployeeList employees={employees} />}
          </div>
        </div>
      </div>
    </div>
  )
}
