import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function DetailPage() {
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        );

        if (isMounted) {
          setProduct(res.data.product);
        }
      } catch (err) {
        console.log(err);
        setError("Failed to load product");
      }

      setLoading(false);
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [barcode]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
  <div style={{ padding: "20px" }}>
    {/* ✅ ADD THIS WRAPPER */}
    <div style={{ maxWidth: "500px", margin: "auto" }}>
      
      <button onClick={() => navigate(-1)}>⬅ Back</button>

      <h2>{product?.product_name}</h2>

      {product?.image_front_small_url && (
        <img
          src={product.image_front_small_url}
          alt={product.product_name}
          width="150"
        />
      )}

      <p><strong>Brand:</strong> {product?.brands || "N/A"}</p>
      <p><strong>Calories:</strong> {product?.nutriments?.energy_kcal || "N/A"}</p>
      <p><strong>Fat:</strong> {product?.nutriments?.fat || "N/A"}</p>
      <p><strong>Sugar:</strong> {product?.nutriments?.sugars || "N/A"}</p>

    </div>
  </div>
);
}

export default DetailPage;