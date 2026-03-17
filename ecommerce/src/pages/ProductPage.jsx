import Navbar from "../components/Navbar";
import ProductGallery from "../components/ProductGallery";
import ProductInfo from "../components/ProductInfo";
import FeatureCards from "../components/FeatureCards";
import Specs from "../components/Specs";
import Reviews from "../components/Reviews";
import RelatedProducts from "../components/RelatedProducts";
import ProductTabs from "../components/ProductTabs";
import { useProduct } from "../hooks/useProduct";

export default function ProductPage({ productId = "iphone-15", onNavigate }) {
  const { loading, error, product, related } = useProduct(productId);

  return (
    <div className="min-h-screen bg-slate-50 bg-[radial-gradient(1200px_circle_at_50%_-200px,rgba(15,23,42,0.08),transparent_70%),radial-gradient(900px_circle_at_20%_200px,rgba(59,130,246,0.08),transparent_65%)]">

      <Navbar onNavigate={onNavigate} />

      {/* Tabs */}
      <ProductTabs
        tabs={[
          { id: "product-info", label: "Overview" },
          { id: "specifications", label: "Specs" },
          { id: "reviews", label: "Reviews" },
          { id: "related", label: "Related" },
        ]}
      />

      {/* Product Information */}
      <section id="product-info" style={{ scrollMarginTop: "var(--sticky-offset, 220px)" }}>
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-7">
                <div className="aspect-square rounded-2xl bg-white/70 shadow-sm ring-1 ring-slate-200 animate-pulse" />

                <div className="mt-4 grid grid-cols-4 gap-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-xl bg-white/70 ring-1 ring-slate-200 animate-pulse"
                    />
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white/80 shadow-sm ring-1 ring-slate-200 p-6">
                  <div className="h-8 w-3/4 bg-slate-200 rounded animate-pulse" />
                  <div className="mt-3 h-4 w-1/2 bg-slate-200 rounded animate-pulse" />
                  <div className="mt-6 h-10 w-2/5 bg-slate-200 rounded animate-pulse" />
                  <div className="mt-6 h-12 w-full bg-slate-200 rounded animate-pulse" />
                </div>
              </div>
            </div>
          ) : error || !product ? (
            <div className="rounded-2xl bg-white/90 p-8 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-xl font-semibold text-slate-900">
                Could not load product
              </h2>
              <p className="mt-2 text-slate-600 text-sm">
                {error?.message || "Product not found."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-7">
                <ProductGallery title={product.title} images={product.images} />
              </div>

              <div className="lg:col-span-5 lg:sticky lg:top-6">
                <ProductInfo product={product} />
              </div>
            </div>
          )}
        </main>
      </section>

      {/* Feature Cards */}
      {!loading && product && (
        <section>
          <FeatureCards highlights={product.highlights} />
        </section>
      )}

      {/* Specifications */}
      {!loading && product && (
        <section id="specifications" style={{ scrollMarginTop: "var(--sticky-offset, 220px)" }}>
          <Specs specs={product.specs} />
        </section>
      )}

      {/* Reviews */}
      {!loading && product && (
        <section id="reviews" style={{ scrollMarginTop: "var(--sticky-offset, 220px)" }}>
          <Reviews reviews={product.reviews} />
        </section>
      )}

      {/* Related Products */}
      {!loading && product && (
        <section id="related" style={{ scrollMarginTop: "var(--sticky-offset, 220px)" }}>
          <RelatedProducts products={related} />
        </section>
      )}

    </div>
  );
}
