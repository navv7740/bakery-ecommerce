import { useParams } from "react-router-dom";
import { useState, useContext } from "react";
import Products from "../details/Products";
import { CartContext } from "../../Context/CartContext";
import { WishlistContext } from "../../Context/WishlistContext";
import ProductCard from "../component/ProductCard";
import "./Description.css";

function Description() {

  const { id } = useParams();

  const product = Products.find(
    item => item.id === Number(id)
  );

  const [currentImage, setCurrentImage] = useState(0);
  const [added, setAdded] = useState(false);
  const { addToCart } = useContext(CartContext);

  const {
    wishlist,
    addToWishlist,
    removeFromWishlist
  } = useContext(WishlistContext);

  if (!product) {

    return <h2>Product not found.</h2>;

  }

  const inWishlist = wishlist.some(
    item => item.id === product.id
  );

  const relatedProducts = Products.filter(
    item =>
      item.category === product.category &&
      item.id !== product.id
  ).slice(0, 3);

  return (

    <div className="description-page">

      <div className="description-container">

        <div className="left-side">

          <img
            className="main-image"
            src={product.images[currentImage]}
            alt={product.name}
          />

          <div className="thumbnail-container">

            {product.images.map((img, index) => (

              <img

                key={index}

                src={img}

                alt=""

                className={currentImage === index ? "active-thumb" : ""}

                onClick={() => setCurrentImage(index)}

              />

            ))}

          </div>

        </div>

        <div className="right-side">

          <h1>{product.name}</h1>

          <p className="rating">
            ⭐ {product.rating}
          </p>

          <h2 className="price">
            ₹{product.price}
          </h2>

          <p className="description">
            {product.description}
          </p>

          <div className="features">

            <p>✔ Freshly Baked Daily</p>

            <p>✔ Premium Ingredients Only</p>

            <p>✔ Same Day Delivery</p>

            <p>✔ Eggless Available</p>

          </div>

          <div className="buttons">

            <button

              className="wishlist"

              onClick={() => {

                if (inWishlist) {
                  removeFromWishlist(product.id);
                }

                else {
                  addToWishlist(product);
                }

              }}

            >
              {inWishlist ? "❤️ Wishlisted" : "🤍 Add to Wishlist"}
            </button>

            <button
              className="bag"
              onClick={() => {
                addToCart(product);
                setAdded(true);
              }}
            >
              {added ? "Added to Bag" : "🛍 Add to Bag"}
            </button>

          </div>

        </div>

      </div>

      <h2 className="related-title">

        You May Also Like

      </h2>

      <div className="related-products">

        {relatedProducts.map(product => (

          <ProductCard

            key={product.id}

            product={product}

          />

        ))}

      </div>

    </div>

  );

}

export default Description;