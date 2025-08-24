import React, { useState, useEffect } from "react";

const initialProducts = [
  { id: 1, name: "Wheat", quantity: 120, price: 1200 },
  { id: 2, name: "Rice", quantity: 80, price: 900 },
  { id: 3, name: "Corn", quantity: 150, price: 800 },
  { id: 4, name: "Barley", quantity: 100, price: 700 },
  { id: 5, name: "Oats", quantity: 140, price: 650 },
  { id: 6, name: "Soybeans", quantity: 95, price: 1100 },
  { id: 7, name: "Sugar", quantity: 130, price: 750 },
  { id: 8, name: "Coffee", quantity: 60, price: 1500 },
];

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    setProducts(initialProducts);
  }, []);

  return (
    <div>
      <h2>All Products</h2>
      <ul>
        {products.map(p => <li key={p.id}>{p.name} - Qty: {p.quantity} - Price: {p.price}</li>)}
      </ul>
    </div>
  );
}
