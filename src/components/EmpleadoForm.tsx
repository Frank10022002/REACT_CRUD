"use client";
import { createEmpleado, updateEmpleado } from "@/app/actions";
import { useState } from "react";

// Definimos la interfaz del empleado
interface Empleado {
  id: number;
  nombre: string;
  email: string;
  cargo: string;
}

interface FormProps {
  onClose: () => void;
  empleadoToEdit?: Empleado | null; // Opcional: si existe, es modo edición
}

export default function EmpleadoForm({ onClose, empleadoToEdit }: FormProps) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    if (empleadoToEdit) {
      // Modo Edición
      await updateEmpleado(empleadoToEdit.id, formData);
    } else {
      // Modo Creación
      await createEmpleado(formData);
    }
    setIsLoading(false);
    onClose();
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Nombre
        </label>
        <input
          name="nombre"
          defaultValue={empleadoToEdit?.nombre}
          required
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Email</label>
        <input
          name="email"
          defaultValue={empleadoToEdit?.email}
          required
          type="email"
          className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Cargo</label>
        <select
          name="cargo"
          defaultValue={empleadoToEdit?.cargo}
          className="w-full border rounded-lg p-2 bg-white"
        >
          <option value="Developer">Developer</option>
          <option value="Designer">Designer</option>
          <option value="Manager">Manager</option>
        </select>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? "Guardando..." : empleadoToEdit ? "Actualizar" : "Crear"}
        </button>
      </div>
    </form>
  );
}
