import { useNavigate } from "react-router-dom";

function FoodCard({ product, dispatch }) {
  const navigate = useNavigate();

  return (
    <div
      style={{ border: "1px solid black", margin: "10px", padding: "10px" }}
      onClick={() => navigate(`/product/${product.code}`)}
    >
      <h3>{product.product_name}</h3>

      {/* ✅ ADD THIS IMAGE BLOCK */}
      {product.image_front_small_url && (
        <img
          src={product.image_front_small_url}
          alt={product.product_name}
          width="100"
          style={{ display: "block", marginBottom: "10px" }}
        />
      )}

      <button
        onClick={(e) => {
          e.stopPropagation(); // 👈 keeps navigation from triggering
          dispatch({ type: "ADD", payload: product });
        }}
      >
        Save
      </button>
    </div>
  );
}

export default FoodCard;