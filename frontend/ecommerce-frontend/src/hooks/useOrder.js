import { useState } from "react";
import { createOrder, getOrders } from "../services/order.service.js";

export const useOrder = () => {
  const [orders, setOrders] = useState([]); 
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const makeOrder = async (orderData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await createOrder(orderData);
      return res.data;
    } catch (err) {
      console.error("useOrder makeOrder ERROR =>", err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Obtener todas las órdenes (opcional)
  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getOrders();
      const data = res.data;
      if (Array.isArray(data)) {
        setOrders(data);
      } else if (Array.isArray(data?.content)) {
        setOrders(data.content);
      } else {
        setOrders([]);
      }
      return orders;
    } catch (err) {
      console.error("useOrder fetchOrders ERROR =>", err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    orders,
    loading,
    error,
    makeOrder,
    fetchOrders,
  };
};
