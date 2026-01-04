const Cart = ({ cart, updateQuantity, removeItem }) => {
  const totalItems = cart.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, i) => sum + i.quantity * i.price,
    0
  );

  if (cart.length === 0) {
    return <p>Cart is empty</p>;
  }

  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.map(item => (
        <div key={item.id}>
          <span>{item.name}</span>
          <input
            type="number"
            value={item.quantity}
            min="1"
            max={item.stock}
            onChange={e =>
              updateQuantity(item.id, Number(e.target.value))
            }
          />
          <button onClick={() => removeItem(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total Items: {totalItems}</h3>
      <h3>Total Price: ₹{totalPrice}</h3>
    </div>
  );
};

export default Cart;
