import { useEffect, useState } from "react";
import { getProductById, getRelatedProducts } from "../services/products";

export function useProduct(productId) {
  const [state, setState] = useState({
    currentId: null,
    error: null,
    product: null,
    related: [],
  });

  useEffect(() => {
    let cancelled = false;

    Promise.all([getProductById(productId), getRelatedProducts(productId)])
      .then(([product, related]) => {
        if (cancelled) return;
        setState({ currentId: productId, error: null, product, related });
      })
      .catch((err) => {
        if (cancelled) return;
        setState({ currentId: productId, error: err, product: null, related: [] });
      });

    return () => {
      cancelled = true;
    };
  }, [productId]);

  const loading = state.currentId !== productId;
  return { loading, error: state.error, product: state.product, related: state.related };
}
