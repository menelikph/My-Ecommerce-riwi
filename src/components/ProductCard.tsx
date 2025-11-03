/* eslint-disable @next/next/no-img-element */
'use client'

type ProductProps = {
  name: string;
  price: number;
  image: string;
  onBuy: () => void;
};

export default function ProductCard({ name, price, image, onBuy }: ProductProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
        <p className="text-indigo-600 font-bold">${price.toFixed(2)}</p>
        <button
          onClick={onBuy}
          className="mt-3 w-full bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-lg transition"
        >
          Comprar
        </button>
      </div>
    </div>
  );
}
