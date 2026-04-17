"use client";

import Image from "next/image";

const ProductList = ({ products }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {products.map((product) => (
        <div key={product.id} className="border p-3 rounded-lg">
          <Image
            src={product.images?.[0] || product.thumbnail}
            alt={product.title}
            width={200}
            height={200}
            className="w-full h-40 object-cover"
          />

          <h2 className="mt-2 font-semibold">{product.title}</h2>
          <p className="text-sm text-gray-500">${product.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
