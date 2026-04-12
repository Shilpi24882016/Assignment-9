import { useState } from "react";

export default function App() {
  const [products] = useState([
    { id: 1, name: "Mechanical Keyboard", price: 120 },
    { id: 2, name: "Wireless Mouse", price: 50 },
    { id: 3, name: "Desk Pad", price: 25 }
  ]);

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);

    if (exists) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const increaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    ));
  };

  const decreaseQty = (id) => {
    setCart(cart.map(item =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    ));
  };

  const total = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  return (
    <div>
      <div>
        <h2>Store Products</h2>
        {products.map(product => (
          <div key={product.id}>
            <h3>{product.name} - ${product.price}</h3>
            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div>
        <h2>Your Cart</h2>
        {cart.map(item => (
          <div key={item.id}>
            <h3>{item.name}</h3>
            <p>Price: ${item.price}</p>

            <button onClick={() => decreaseQty(item.id)}>-1</button>
            <span> Qty: {item.qty} </span>
            <button onClick={() => increaseQty(item.id)}>+1</button>

            <button onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </div>
        ))}

        <h2>Total: ${total}</h2>
      </div>

    </div>
  );
}