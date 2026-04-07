import SearchBar from "../components/SearchBar";
import FoodList from "../components/FoodList";
import useFoodSearch from "../hooks/useFoodSearch";
import ErrorMessage from "../components/ErrorMessage";

function HomePage({ dispatch }) {
  const { products, loading, error, searchFood } = useFoodSearch();

  return (
    <div style={{ padding: "20px" }}>
      <h1>🍔 Food Search App</h1>

      <SearchBar onSearch={searchFood} />

      {/* STATES */}
      {loading && <p>Loading...</p>}

      {error && <ErrorMessage message={error} />}

      {!loading && products.length === 0 && (
        <p>Start searching for food...</p>
      )}

      {products.length > 0 && (
        <FoodList products={products} dispatch={dispatch} />
      )}
    </div>
  );
}

export default HomePage;