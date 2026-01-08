import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import Loader from "../components/Loader";
import "../css/products.css";


export default function ProductList() {
  const { products, loading, error } = useProducts();

  if (loading) return <Loader text="Cargando productos..." />;
  if (error) return <p>Error al cargar productos</p>;

  console.log("PRODUCTS =>", products);

  console.log("RENDER ProductList");

  return (
  <div className="products-page">
    <h2>Catálogo de Productos</h2>

    <div className="products-grid">
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <h3>{p.name}</h3>

          <p className="description">{p.description}</p>

          <div className="meta">
            <span className="price">${p.price}</span>
            <span className={`status ${p.available ? "ok" : "no"}`}>
              {p.available ? "Disponible" : "No disponible"}
            </span>
          </div>

          <Link to={`/products/${p.id}`} className="btn">
            Ver detalle
          </Link>
        </div>
      ))}
    </div>
  </div>
);


}
