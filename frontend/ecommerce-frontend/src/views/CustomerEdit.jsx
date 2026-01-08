import { useEffect, useState } from "react";
import { useCustomer } from "../hooks/useCustomer";
import { updateCustomer } from "../services/customer.service";
import { useNavigate } from "react-router-dom";
import "../css/customer-edit.css";


export default function CustomerEdit() {
  const { customer, loading } = useCustomer();
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (customer) setForm(customer);
  }, [customer]);

  if (loading) return <p>Cargando datos...</p>;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateCustomer(form);
    navigate("/profile");
  };

  return (
  <div className="customer-edit-page">
    <form onSubmit={handleSubmit} className="customer-edit-form">
      <h2>Actualizar Perfil</h2>

      <label>
        Nombre
        <input
          name="name"
          value={form.name || ""}
          onChange={handleChange}
        />
      </label>

      <label>
        Dirección
        <input
          name="address"
          value={form.address || ""}
          onChange={handleChange}
        />
      </label>

      <button type="submit">Guardar cambios</button>
    </form>
  </div>
);

}
