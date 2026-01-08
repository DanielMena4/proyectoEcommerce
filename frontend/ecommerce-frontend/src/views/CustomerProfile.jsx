import { useCustomer } from "../hooks/useCustomer";
import Loader from "../components/Loader";
import "../css/customer-profile.css";


export default function CustomerProfile() {
  const { customer, loading, error } = useCustomer();

  if (loading) return <Loader text="Cargando perfil..." />;
  if (error) return <p>{error}</p>;
  if (!customer) return null;

  return (
  <div className="customer-profile-page">
    <h2>Perfil del Cliente</h2>

    <div className="customer-card">
      <p><strong>Nombre:</strong> {customer.name}</p>
      <p><strong>Email:</strong> {customer.email}</p>
      <p>
        <strong>Estado:</strong>{" "}
        <span className={customer.active ? "active" : "inactive"}>
          {customer.active ? "Activo" : "Inactivo"}
        </span>
      </p>
    </div>
  </div>
);

}
