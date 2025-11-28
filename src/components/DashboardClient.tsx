"use client";

import { useState } from "react";
import { Pencil, Trash2, Plus } from "lucide-react";
import Modal from "./Modal";
import EmpleadoForm from "./EmpleadoForm";
import { deleteEmpleado } from "@/app/actions";

// Recibimos los datos desde el servidor
export default function DashboardClient({ empleados }: { empleados: any[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmpleado, setEditingEmpleado] = useState<any>(null);

  // Abrir modal para crear
  const handleCreate = () => {
    setEditingEmpleado(null);
    setIsModalOpen(true);
  };

  // Abrir modal para editar
  const handleEdit = (emp: any) => {
    setEditingEmpleado(emp);
    setIsModalOpen(true);
  };

  // Eliminar
  const handleDelete = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este registro?")) {
      await deleteEmpleado(id);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard CRUD</h1>
          <p className="text-gray-500">Gestión profesional de empleados</p>
        </div>
        <button
          onClick={handleCreate}
          className="flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl hover:bg-gray-800 transition shadow-lg"
        >
          <Plus size={18} /> Nuevo Empleado
        </button>
      </div>

      {/* Tabla Elegante */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
            <tr>
              <th className="px-6 py-4 font-semibold">Empleado</th>
              <th className="px-6 py-4 font-semibold">Cargo</th>
              <th className="px-6 py-4 font-semibold">Estado</th>
              <th className="px-6 py-4 font-semibold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {empleados.map((emp) => (
              <tr key={emp.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{emp.nombre}</div>
                  <div className="text-gray-400 text-xs">{emp.email}</div>
                </td>
                <td className="px-6 py-4">
                  <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded-md text-xs font-medium border border-blue-100">
                    {emp.cargo}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {emp.estado}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(emp)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {empleados.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gray-400">
                  No hay datos.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Reutilizable */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingEmpleado ? "Editar Empleado" : "Nuevo Empleado"}
      >
        <EmpleadoForm
          onClose={() => setIsModalOpen(false)}
          empleadoToEdit={editingEmpleado}
        />
      </Modal>
    </div>
  );
}
