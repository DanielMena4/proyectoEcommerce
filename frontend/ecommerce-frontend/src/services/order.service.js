import api from "./api";

export const createOrder = (orderData) => api.post("/order", orderData);
export const getOrders = () => api.get("/order");
export const getOrderById = (id) => api.get(`/order/${id}`);
