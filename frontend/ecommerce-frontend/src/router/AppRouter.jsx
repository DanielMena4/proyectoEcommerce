import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

const ProductList = lazy(() => import("../views/ProductList"));
const ProductDetail = lazy(() => import("../views/ProductDetail"));

const CustomerProfile = lazy(() => import("../views/CustomerProfile"));
const CustomerEdit = lazy(() => import("../views/CustomerEdit"));

export default function AppRouter() {
  return (
    <Suspense fallback={<p>Cargando...</p>}>
      <Routes>
        {/* PRODUCT */}
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />

        {/* CUSTOMER */}
        <Route path="/customer/profile" element={<CustomerProfile />} />
        <Route path="/customer/profile/edit" element={<CustomerEdit />} />
      </Routes>
    </Suspense>
  );
}
