import { getEmpleados } from "./actions";
import DashboardClient from "@/components/DashboardClient";

export default async function Page() {
  // Obtenemos datos en el servidor (SEO Friendly y Rápido)
  const empleados = await getEmpleados();

  return (
    <main className="min-h-screen bg-gray-50">
      <DashboardClient empleados={empleados} />
    </main>
  );
}
