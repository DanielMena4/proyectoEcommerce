import api from "./api";

// perfil SIMULADO (primer customer)
export const getCustomerProfile = () => api.get("/customer/1");

export const updateCustomer = (data) =>
  api.put("/customer/1", data);
