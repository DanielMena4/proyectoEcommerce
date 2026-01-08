import api from "./api";

export const getProducts = () => api.get("/product");
export const getProductById = (id) => api.get(`/product/${id}`);
