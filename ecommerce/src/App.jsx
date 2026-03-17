import { useCallback, useEffect, useState } from "react";
import ProductPage from "./pages/ProductPage";

function getProductIdFromUrl() {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get("id") || "iphone-15";
  } catch {
    return "iphone-15";
  }
}

function setProductIdInUrl(productId) {
  const url = new URL(window.location.href);
  url.searchParams.set("id", productId);
  window.history.pushState({}, "", url);
}

function App() {
  const [productId, setProductId] = useState(() => getProductIdFromUrl());

  useEffect(() => {
    const onPopState = () => setProductId(getProductIdFromUrl());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((nextProductId) => {
    setProductIdInUrl(nextProductId);
    setProductId(nextProductId);
  }, []);

  return (
    <div>
      <ProductPage productId={productId} onNavigate={navigate} />
    </div>
  );
}

export default App;
