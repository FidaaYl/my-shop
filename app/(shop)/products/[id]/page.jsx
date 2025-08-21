// app/(shop)/products/[id]/page.jsx

import { notFound } from "next/navigation";
// ✅ This import is correct for the service file above. It's a named import.
import { productService } from "@/lib/services/product.service.js";
import ProductDetails from "@/components/product/ProductDetails";

export default async function ProductDetailPage({ params }) {
  const  id  = await params.id;

  // This will now call the 'getProductById' function from the exported 'productService' object.
  const { success, product, error } = await productService.getProductById(id);

  if (error || !success || !product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}
