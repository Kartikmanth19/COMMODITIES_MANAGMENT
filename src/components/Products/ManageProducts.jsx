import React, { useState } from "react";

export default function ManageProducts() {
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

  const [products, setProducts] = useState(initialProducts);
  const [newProduct, setNewProduct] = useState({ name: "", quantity: "", price: "" });
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({ name: "", quantity: "", price: "" });

  // Add new product handler
  const handleAdd = () => {
    if (!newProduct.name || !newProduct.quantity || !newProduct.price) return;
    setProducts([
      ...products,
      {
        ...newProduct,
        id: Date.now(),
        quantity: parseInt(newProduct.quantity, 10),
        price: parseFloat(newProduct.price),
      },
    ]);
    setNewProduct({ name: "", quantity: "", price: "" });
  };

  // Enter edit mode
  const handleEdit = (product) => {
    setEditId(product.id);
    setEditData({ ...product });
  };

  // Save the edit
  const handleSave = () => {
    setProducts(products.map(p =>
      p.id === editId
        ? { ...editData, quantity: parseInt(editData.quantity, 10), price: parseFloat(editData.price) }
        : p
    ));
    setEditId(null);
  };

  // Cancel the edit
  const handleCancel = () => {
    setEditId(null);
  };

  return (
    <div>
      <h2>Manage Products</h2>
      <ul style={{ padding: 0 }}>
        {products.map(p => (
          <li key={p.id} style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.8rem", borderBottom: "1px solid #eee", paddingBottom: "0.5rem" }}>
            {editId === p.id ? (
              <>
                <input
                  value={editData.name}
                  onChange={e => setEditData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Name"
                  type="text"
                  style={{ width: 110 }}
                />
                <input
                  value={editData.quantity}
                  onChange={e => setEditData(prev => ({ ...prev, quantity: e.target.value }))}
                  type="number" placeholder="Quantity"
                  style={{ width: 80 }}
                />
                <input
                  value={editData.price}
                  onChange={e => setEditData(prev => ({ ...prev, price: e.target.value }))}
                  type="number" placeholder="Price"
                  style={{ width: 80 }}
                />
                <button onClick={handleSave} style={{ marginLeft: 10 }}>Save</button>
                <button onClick={handleCancel} style={{ marginLeft: 2, backgroundColor: "#bbb", color: "#fff" }}>Cancel</button>
              </>
            ) : (
              <>
                <span style={{ minWidth: 90 }}>{p.name}</span>
                <span style={{ minWidth: 70 }}>Qty: {p.quantity}</span>
                <span style={{ minWidth: 90 }}>₹{p.price}</span>
                <button
                  title="Edit"
                  onClick={() => handleEdit(p)}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "1.15em",
                    marginLeft: "auto"
                  }}
                >
                  ✏️
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      <div style={{ marginTop: "2rem", display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <input
          value={newProduct.name}
          onChange={e => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
          placeholder="Name"
          type="text"
          style={{ width: 120 }}
        />
        <input
          value={newProduct.quantity}
          onChange={e => setNewProduct(prev => ({ ...prev, quantity: e.target.value }))}
          type="number" placeholder="Quantity"
          style={{ width: 80 }}
        />
        <input
          value={newProduct.price}
          onChange={e => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
          type="number" placeholder="Price"
          style={{ width: 80 }}
        />
        <button onClick={handleAdd} style={{ marginLeft: 10 }}>Add Product</button>
      </div>
    </div>
  );
}
