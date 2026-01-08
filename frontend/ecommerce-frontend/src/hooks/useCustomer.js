import { useEffect, useState } from "react";
import { getCustomerProfile } from "../services/customer.service";

export const useCustomer = () => {
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCustomerProfile()
      .then(res => setCustomer(res.data))
      .catch(() => setError("Error al cargar perfil"))
      .finally(() => setLoading(false));
  }, []);

  return { customer, loading, error };
};
