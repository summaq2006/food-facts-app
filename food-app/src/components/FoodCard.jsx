function FoodCard({ product }) {
  const image = product.image_front_thumb_url || "https://via.placeholder.com/150";

  return (
    <div className="card">
      <img src={image} alt={product.product_name || "No name"} />

      <h3>{product.product_name || "Unknown Product"}</h3>
      <p>{product.brands || "Unknown Brand"}</p>

      <p>Calories: {product.nutriments?.energy_kcal || "N/A"}</p>
      <p>Protein: {product.nutriments?.proteins || "N/A"} g</p>
      <p>Fat: {product.nutriments?.fat || "N/A"} g</p>
    </div>
  );
}

export default FoodCard;