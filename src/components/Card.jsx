import { useCart } from "../context/CartContext";

const Card = () => {
  const { cart, removeFromCart, updateQty, total } = useCart();
  return (
    <div className="container">
      <h2 className="mb-3">Your Cart</h2>

      {cart.length === 0 ? (
        <div className="alert alert-info">No product in cart</div>
      ) : (
        <>
          <table className="table table-bordered align-middle">
            <thead className="table-light">
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Qty</th>
                <th>Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((val) => (
                <tr key={val.id}>
                  <td>{val.name}</td>
                  <td>${val.price}</td>
                  <td style={{ width: "100px" }}>
                    <input
                      className="form-control text-center"
                      min="1"
                      type="number"
                      value={val.qty}
                      onChange={(e) =>
                        updateQty(val.id, Number(e.target.value))
                      }
                    />
                  </td>
                  <td>${val.price * val.qty}</td>
                  <td>
                    <button
                      onClick={() => removeFromCart(val.id)}
                      className="btn btn-outline-danger btn-sm"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-end fw-bold fs-5">Total: {total.toFixed(2)}</div>
        </>
      )}
    </div>
  );
};

export default Card;
