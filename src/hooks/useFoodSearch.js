import { useState } from "react";
import axios from "axios";

export default function useFoodSearch() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchFood = async (query) => {
    setLoading(true);
    setError("");

    try {
                    const res = await axios.get(
                   "https://world.openfoodfacts.org/cgi/search.pl",
              {
                  params: {
                  search_terms: query,
                  search_simple: 1,
                  action: "process",
                  json: 1,
                 },
              }
            );

               const filtered =
               res.data?.products?.filter((p) => p.product_name && p.product_name.trim() !== "") || [];
      setProducts(filtered);
    } catch (err) {
                  console.log(err); // 👈 VERY IMPORTANT for debugging
                  setError("API issue. Try another search.");
                  setProducts([]);
                 }

    setLoading(false);
  };

  return { products, loading, error, searchFood };
}