import { useAuth } from "@/lib/auth";
import { ManufacturerDashboard } from "@/components/manufacturer-dashboard";
import { SupplierDashboard } from "@/components/supplier-dashboard";
import { PharmacistDashboard } from "@/components/pharmacist-dashboard";
import { PatientDashboard } from "@/components/patient-dashboard";
import { Navbar } from "@/components/navbar";

export default function Dashboard() {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  const renderDashboard = () => {
    switch (user.role) {
      case "manufacturer":
        return <ManufacturerDashboard />;
      case "supplier":
        return <SupplierDashboard />;
      case "pharmacist":
        return <PharmacistDashboard />;
      case "patient":
        return <PatientDashboard />;
      default:
        return <div>Invalid role</div>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        {renderDashboard()}
      </main>
    </div>
  );
}
