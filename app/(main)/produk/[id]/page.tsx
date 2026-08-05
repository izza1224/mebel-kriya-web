import Breadcrumb from "@/components/product-detail/Breadcrumb";
import ProductGallery from "@/components/product-detail/ProductGallery";
import ProductInfo from "@/components/product-detail/ProductInfo";
import ProductSpecs from "@/components/product-detail/ProductSpecs";
import ProductFeatures from "@/components/product-detail/ProductFeatures";
import ProductCTA from "@/components/product-detail/ProductCTA";
import RelatedProducts from "@/components/product-detail/RelatedProducts";
import { PRODUCTS_DB } from "@/data/product-detail";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const baseId = id.split("-")[0];
  const product = PRODUCTS_DB[baseId];
  return {
    title: product ? product.name : "Produk Tidak Ditemukan",
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  // Strip suffix (e.g. elysian-2 -> elysian)
  const baseId = id.split("-")[0];
  
  const product = PRODUCTS_DB[baseId];

  if (!product) {
    notFound();
  }

  return (
    <main className="pt-32 pb-32 bg-background-stitch min-h-screen">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <Breadcrumb 
          category={product.category} 
          subcategory={product.subcategory} 
          productName={product.name} 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <ProductGallery images={product.images} />
          
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-10">
            <ProductInfo product={product} />
            <ProductSpecs specs={product.specs} />
            <ProductFeatures features={product.features} />
            <ProductCTA productName={product.name} price={product.price} />
          </div>
        </div>

        <RelatedProducts products={product.relatedProducts} />
      </div>
    </main>
  );
}
