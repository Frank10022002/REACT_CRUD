"use client";
import { createEmpleado, updateEmpleado } from "@/app/actions";
import { useState } from "react";

interface Empleado {
  id: number;
  nombre: string;
  email: string;
  cargo: string;
}

interface FormProps {
  onClose: () => void;
  empleadoToEdit?: Empleado | null;
}

export default function EmpleadoForm({ onClose, empleadoToEdit }: FormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setIsLoading(true);
    setError(null); // Limpiamos errores anteriores

    try {
      if (empleadoToEdit) {
        // --- MODO EDICIÓN ---
        const res = await updateEmpleado(empleadoToEdit.id, formData);
        if (res?.success) {
          onClose();
        } else {
          setError(res?.message || "Error al actualizar");
        }
      } else {
        // --- MODO CREACIÓN ---
        const respuesta = await createEmpleado(formData);

        if (respuesta?.success) {
          onClose(); // Todo salió bien
        } else {
          // Aquí mostramos el error que viene del servidor (ej. "Correo duplicado")
          setError(respuesta?.message || "Error desconocido");
        }
      }
    } catch (e) {
      setError("Error de conexión.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      {/* 🔴 AQUÍ SE MUESTRA EL ERROR SI EXISTE */}
      {error && (
        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-200 animate-pulse">
          ⚠️ {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Nombre
        </label>
        <input
          name="nombre"
          defaultValue={empleadoToEdit?.nombre}
          required
          placeholder="Ej. Juan Perez"
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-black focus:border-black outline-none transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          name="email"
          defaultValue={empleadoToEdit?.email}
          required
          type="email"
          placeholder="juan@empresa.com"
          className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-black focus:border-black outline-none transition"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Cargo
        </label>
        <select
          name="cargo"
          defaultValue={empleadoToEdit?.cargo}
          className="w-full border border-gray-300 rounded-lg p-2.5 bg-white focus:ring-2 focus:ring-black focus:border-black outline-none transition"
        >
          <option value="Developer">Developer</option>
          <option value="Designer">Designer</option>
          <option value="Manager">Manager</option>
        </select>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition font-medium"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50 transition shadow-md font-medium flex items-center gap-2"
        >
          {isLoading && <span className="animate-spin">⏳</span>}
          {isLoading ? "Guardando..." : empleadoToEdit ? "Actualizar" : "Crear"}
        </button>
      </div>
    </form>
  );
}
