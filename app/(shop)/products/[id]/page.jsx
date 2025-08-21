// app/(shop)/products/[id]/page.jsx

import { notFound } from "next/navigation";
import { productsService } from "@/lib/services/product.service.js";
import ProductDetails from "../../../../components/product/ProductDetails";

export default async function ProductDetailPage({ params }) {
  // ✅ Corrected ID Access: Now we get the 'id' from the resolved 'params' object
  const id = params.id;

  const { success, product, error } = await productsService.getProductById(id);

  if (error || !success || !product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}
