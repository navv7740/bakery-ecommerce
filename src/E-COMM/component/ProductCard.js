
import "./ProductCard.css";
import { FaHeart, FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";

import { useState, useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import { Link } from "react-router-dom";
import { WishlistContext } from "../../Context/WishlistContext";

function ProductCard({ product }) {
  const [currentImage, setCurrentImage] = useState(0);
  const [added, setAdded] = useState(false);
  const { addToCart } = useContext(CartContext);
  const { wishlist, addToWishlist,removeFromWishlist } = useContext(WishlistContext);
  const inWishlist = wishlist.some(item => item.id === product.id);
  return (
    <div className="card">

      <div className="image-container">

<Link to={`/product/${product.id}`} className="product-link">
<img
src={product.images[currentImage]}
alt={product.name}
/>
</Link>

<Link
to={`/product/${product.id}`}
className="product-link"
>
</Link>

        <button
    className="wishlist-btn"
    onClick={() => {
        if (inWishlist) {
            removeFromWishlist(product.id);
        } else {
            addToWishlist(product);
        }
    }}
>
    <FaHeart className={inWishlist ? "heart-active" : ""} />
</button>

        <button
          className="prev-btn"
          onClick={() =>
            setCurrentImage(
              (currentImage - 1 + product.images.length) % product.images.length
            )
          }
        >
          <FaChevronLeft />
        </button>



        <button
          className="next-btn"
          onClick={() =>
            setCurrentImage(
              (currentImage + 1) % product.images.length
            )
          }
        >
          <FaChevronRight />
        </button>

        <div className="dots">
          {product.images.map((_, index) => (
            <span
              key={index}
              className={currentImage === index ? "active" : ""}
            ></span>
          ))}
        </div>

      </div>

      <div className="card-content">

        <h2>{product.name}</h2>

        <p>{product.description}</p>

        <div className="price-rating">

          <h3>₹{product.price}</h3>

          <p>
            <FaStar className="star" />
            {product.rating}
          </p>

        </div>

        <button
          className="bag-btn"
          onClick={() => {
            addToCart(product);
            setAdded(true);
          }}
        >
          {added ? " Added to Bag" : "Add to Bag"}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;

