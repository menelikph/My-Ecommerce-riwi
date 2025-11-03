'use client'

import ProductCard from "@/components/ProductCard";
import axios from "axios";

const products = [
  {
    id: 1,
    name: "Camisa básica",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
  },
  {
    id: 2,
    name: "Tenis deportivos",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1606813909355-4a8b51bdb3b8",
  },
  {
    id: 3,
    name: "Bolso de cuero",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  },
];

export default function HomePage() {
  const handleBuy = async (productName: string) => {
    try {
      await axios.post("/api/send-email", {
        subject: `Compra confirmada: ${productName}`,
        message: `
          <h2>Gracias por tu compra </h2>
          <p>Has comprado <strong>${productName}</strong>. ¡Te llegará pronto!</p>
        `,
      });
      alert(`Correo de compra enviado por ${productName}`);
    } catch {
      alert("Hubo un error al enviar el correo");
    }
  };

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          name={p.name}
          price={p.price}
          image={p.image}
          onBuy={() => handleBuy(p.name)}
        />
      ))}
    </div>
  );
}
