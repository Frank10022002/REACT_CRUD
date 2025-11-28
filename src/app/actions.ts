"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";

const prisma = new PrismaClient();

// --- LEER (Read) ---
export async function getEmpleados() {
  return await prisma.empleado.findMany({ orderBy: { createdAt: "desc" } });
}

// --- CREAR (Create) ---
export async function createEmpleado(formData: FormData) {
  const nombre = formData.get("nombre") as string;
  const email = formData.get("email") as string;
  const cargo = formData.get("cargo") as string;

  await prisma.empleado.create({
    data: { nombre, email, cargo, estado: "Activo" },
  });
  revalidatePath("/");
}

// --- ACTUALIZAR (Update) ---
export async function updateEmpleado(id: number, formData: FormData) {
  const nombre = formData.get("nombre") as string;
  const email = formData.get("email") as string;
  const cargo = formData.get("cargo") as string;

  await prisma.empleado.update({
    where: { id },
    data: { nombre, email, cargo },
  });
  revalidatePath("/");
}

// --- BORRAR (Delete) ---
export async function deleteEmpleado(id: number) {
  await prisma.empleado.delete({ where: { id } });
  revalidatePath("/");
}
