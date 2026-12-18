import { useEffect, useState } from "react";
import { fetchProducts } from "./productsApi.js";

export default function useCatalogueProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setIsLoading(true);
    setError("");

    fetchProducts()
      .then((apiProducts) => {
        if (isCurrent) {
          setProducts(apiProducts);
          setIsLoading(false);
        }
      })
      .catch((requestError) => {
        if (isCurrent) {
          setProducts([]);
          setError(requestError instanceof Error ? requestError.message : "The product service could not be reached.");
          setIsLoading(false);
        }
      });

    return () => {
      isCurrent = false;
    };
  }, [reloadKey]);

  return {
    products,
    isLoading,
    error,
    isDemo: products.length > 0 && products.every((product) => product.isDemo),
    retry: () => setReloadKey((key) => key + 1),
  };
}
