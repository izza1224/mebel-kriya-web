import Breadcrumb from "@/components/product-detail/Breadcrumb";
import ProductGallery from "@/components/product-detail/ProductGallery";
import ProductInfo from "@/components/product-detail/ProductInfo";
import ProductSpecs from "@/components/product-detail/ProductSpecs";
import ProductFeatures from "@/components/product-detail/ProductFeatures";
import ProductCTA from "@/components/product-detail/ProductCTA";
import RelatedProducts from "@/components/product-detail/RelatedProducts";
import { getProductById, getRelatedProducts } from "@/services/firebase/products";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);
  return {
    title: product ? product.name : "Produk Tidak Ditemukan",
  };
}

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product || !product.isPublished) {
    notFound();
  }

  const related = await getRelatedProducts(product.category, product.id, 3);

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
            {product.specs && product.specs.length > 0 && <ProductSpecs specs={product.specs} />}
            {product.features && product.features.length > 0 && <ProductFeatures features={product.features} />}
            <ProductCTA productName={product.name} price={product.price} />
          </div>
        </div>

        <RelatedProducts products={related} />
      </div>
    </main>
  );
}
