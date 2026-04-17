import Image from "next/image";
import { Eye, ShoppingCart, Star } from "lucide-react";

export const dynamic = "force-dynamic";

interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
}

interface Dimensions {
  width: number;
  height: number;
  depth: number;
}

interface Meta {
  createdAt: string;
  updatedAt: string;
  barcode: string;
  qrCode: string;
}

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  dimensions: Dimensions;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  meta: Meta;
  images: string[];
  thumbnail: string;
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

const ProductDetails = async ({ params }: PageProps) => {
  const { id } = await params;

  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch product");
  }

  const product: Product = await res.json();

  const oldPrice = (
    product.price /
    (1 - product.discountPercentage / 100)
  ).toFixed(2);

  const savedAmount = (Number(oldPrice) - product.price).toFixed(2);

  return (
    <section className="bg-white px-4 py-10">
      <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[90px_1fr_440px]">
        <div className="flex flex-row gap-4 lg:flex-col">
          {(product.images?.length ? product.images : [product.thumbnail]).map(
            (img, index) => (
              <div
                key={index}
                className="flex h-[88px] w-[65px] items-center justify-center border border-gray-300 bg-white p-2"
              >
                <Image
                  src={img}
                  alt={`${product.title}-${index}`}
                  width={60}
                  height={80}
                  className="h-auto w-auto object-contain"
                />
              </div>
            ),
          )}
        </div>

        <div className="flex min-h-[520px] items-center justify-center bg-[#f3f3f3] p-8">
          <Image
            src={product.thumbnail || product.images?.[0]}
            alt={product.title}
            width={500}
            height={500}
            className="h-auto max-h-[460px] w-auto object-contain"
            priority
          />
        </div>

        <div>
          <h1 className="text-[24px] font-bold text-black">{product.title}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[24px] font-bold text-[#2563eb]">
                ${product.price}
              </span>
              <span className="text-[18px] text-gray-500 line-through">
                ${oldPrice}
              </span>
            </div>

            <div className="flex items-center gap-1 text-[#f59e0b]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.round(product.rating)
                      ? "fill-[#f59e0b] text-[#f59e0b]"
                      : "text-gray-300"
                  }
                />
              ))}
              <span className="ml-1 text-[15px] font-semibold text-black">
                ({product.reviews.length} reviews)
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[16px] text-black">
            <Eye size={18} />
            <span>
              <strong>250+</strong> peoples are viewing this right now
            </span>
          </div>

          <p className="mt-5 text-[18px] text-black">
            You are saving{" "}
            <span className="font-semibold text-[#16a34a]">${savedAmount}</span>{" "}
            upon purchase
          </p>

          <p className="mt-5 leading-8 text-gray-700">{product.description}</p>

          <div className="mt-5 space-y-4 text-[17px] text-black">
            <p>
              Brand: <span className="font-medium">{product.brand}</span>
            </p>
            <p>
              Category:{" "}
              <span className="font-medium capitalize">{product.category}</span>
            </p>
            <p>
              Tags:{" "}
              <span className="font-medium">
                {product.tags?.length ? product.tags.join(", ") : "No tags"}
              </span>
            </p>
            <p>
              Warranty:{" "}
              <span className="font-medium">
                {product.warrantyInformation}
              </span>
            </p>
          </div>

          <button className="mt-6 flex h-[54px] w-full items-center justify-center gap-3 rounded-[4px] border border-[#2563eb] text-[20px] font-semibold text-[#2563eb] transition hover:bg-[#2563eb] hover:text-white">
            <ShoppingCart size={20} />
            ADD TO CART
          </button>

          <div className="mt-6 rounded bg-[#f5f5f5] px-6 py-5 text-center">
            <div className="mb-3 flex items-center justify-center gap-4 text-sm text-gray-500">
              <span className="rounded bg-blue-100 px-2 py-1">AMEX</span>
              <span className="rounded bg-gray-100 px-2 py-1">G Pay</span>
              <span className="rounded bg-orange-100 px-2 py-1">MC</span>
              <span className="rounded bg-blue-100 px-2 py-1">PayPal</span>
              <span className="rounded bg-indigo-100 px-2 py-1">V</span>
            </div>
{/* ok */}
            <p className="text-[18px] font-semibold text-black">
              Guaranteed safe & secure checkout
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;

