import React from 'react'

export default function EmployeeList({ employees }) {
  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-4 text-gray-700">Listado de empleados</h2>

      <div className="grid gap-4">
        {employees.length === 0 ? (
          <div className="p-6 card rounded-lg shadow text-center text-gray-500">
            No hay empleados. Agregá el primero usando el formulario.
          </div>
        ) : (
          employees.map(emp => (
            <div key={emp.id} className="flex items-center justify-between p-4 card rounded-lg shadow">
              <div>
                <div className="font-medium text-gray-800">{emp.nombre}</div>
                <div className="text-sm text-gray-500">{emp.dni} • {emp.email}</div>
                <div className="text-sm text-gray-500">{emp.direccion}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
