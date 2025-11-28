"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

// --- LEER EMPLEADOS ---
export async function getEmpleados() {
  return await prisma.empleado.findMany({ orderBy: { createdAt: "desc" } });
}

// --- CREAR EMPLEADO ---
export async function createEmpleado(formData: FormData) {
  const nombre = formData.get("nombre") as string;
  const email = formData.get("email") as string;
  const cargo = formData.get("cargo") as string;

  try {
    await prisma.empleado.create({
      data: { nombre, email, cargo, estado: "Activo" },
    });
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    if (error.code === "P2002") {
      return { success: false, message: "El correo electrónico ya existe." };
    }
    return { success: false, message: "Error al crear empleado." };
  }
}

// --- ACTUALIZAR EMPLEADO (Mejorado con Try/Catch) ---
export async function updateEmpleado(id: number, formData: FormData) {
  const nombre = formData.get("nombre") as string;
  const email = formData.get("email") as string;
  const cargo = formData.get("cargo") as string;

  try {
    await prisma.empleado.update({
      where: { id },
      data: { nombre, email, cargo },
    });
    revalidatePath("/");
    return { success: true };
  } catch (error: any) {
    if (error.code === "P2002") {
      return {
        success: false,
        message: "Ese correo ya pertenece a otro usuario.",
      };
    }
    return { success: false, message: "Error al actualizar." };
  }
}

// --- ELIMINAR EMPLEADO ---
export async function deleteEmpleado(id: number) {
  await prisma.empleado.delete({ where: { id } });
  revalidatePath("/");
}

// --- DASHBOARD: ESTADÍSTICAS ---
export async function getDashboardStats() {
  const totalEmpleados = await prisma.empleado.count();

  // Sumar monto total
  const ventasAgregadas = await prisma.venta.aggregate({
    _sum: { monto: true },
    _count: { id: true },
  });

  // Obtener datos para el gráfico (últimas 10)
  const ultimasVentas = await prisma.venta.findMany({
    orderBy: { fecha: "asc" },
    take: 10,
  });

  const chartData = ultimasVentas.map((v) => ({
    fecha: v.fecha.toLocaleDateString("es-PE", {
      day: "2-digit",
      month: "short",
    }),
    monto: v.monto,
  }));

  return {
    totalEmpleados,
    totalIngresos: ventasAgregadas._sum.monto || 0,
    totalTransacciones: ventasAgregadas._count.id || 0,
    chartData,
  };
}

// --- DASHBOARD: GENERAR VENTAS DE PRUEBA ---
export async function seedVentas() {
  for (let i = 0; i < 5; i++) {
    await prisma.venta.create({
      data: {
        monto: Math.floor(Math.random() * 500) + 100,
        fecha: new Date(),
      },
    });
  }
  revalidatePath("/");
}
