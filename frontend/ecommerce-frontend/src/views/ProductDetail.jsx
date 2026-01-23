import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductById } from "../services/product.service.js";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import "../css/product-detail.css";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    getProductById(id)
      .then(res => setProduct(res.data))
      .catch(err => {
        console.error("ProductDetail ERROR =>", err);
        setError(true);
      });
  }, [id]);

  if (error) return <p>Error al cargar el producto</p>;
  if (!product) return <p>Cargando detalle...</p>;

  return (
    <div className="product-detail-page">
      <h2>Detalle del Producto</h2>

      <button className="btn-back" onClick={() => navigate("/products")}>
        ← Volver al listado
      </button>

      <div className="product-detail-card">
        <p><strong>Nombre:</strong> {product.name}</p>
        <p><strong>Precio:</strong> ${product.price}</p>
        <p><strong>Descripción:</strong> {product.description}</p>
        <p><strong>Stock:</strong> {product.stock}</p>

        <button onClick={() => addToCart(product)}>
          Agregar al carrito
        </button>
      </div>
      
<Link to="/cart" className="btn-cart">
  Ver Carrito
</Link>
    </div>
  );
}
