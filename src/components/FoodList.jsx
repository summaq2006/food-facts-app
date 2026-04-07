import FoodCard from "./FoodCard";

function FoodList({ products, dispatch }) {
  return (
    <div className="list">
      {products.map((item, index) => (
        <FoodCard
          key={item.code || index}
          product={item}
          dispatch={dispatch}
        />
      ))}
    </div>
  );
}

export default FoodList;