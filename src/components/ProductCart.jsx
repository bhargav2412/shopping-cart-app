import { useCart } from "../context/CartContext";

const ProductCart = ({ products }) => {
  const { addToCart } = useCart();
  return (
    <div className="card shadow-sm h-100 text-center">
      <div className="card-body">
        <h5 className="card-title">{products.name}</h5>
        <p className="card-text">${products.price}</p>
        <button className="btn btn-primary" onClick={() => addToCart(products)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCart;
