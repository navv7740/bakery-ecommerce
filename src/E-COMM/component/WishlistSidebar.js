import { useState, useContext } from "react"; 

import { WishlistContext } from "../../Context/WishlistContext";
import { CartContext } from "../../Context/CartContext";
import "./WishlistSidebar.css";

function WishlistSidebar({ isOpen, closeWishlist }) {

    const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const [added, setAdded] = useState(false);

    const { addToCart } = useContext(CartContext);

    return (

        <div className={`wishlist-sidebar ${isOpen ? "open" : ""}`}>

            <div className="wishlist-header">

                <h2>My Wishlist </h2>

                <button onClick={closeWishlist}>
                    ✕
                </button>

            </div>

            {wishlist.length === 0 ? (

                <p className="empty">
                    Your wishlist is empty.
                </p>

            ) : (

                wishlist.map(item => (

                    <div
                        className="wishlist-item"
                        key={item.id}
                    >

                        <img
                            src={item.images[0]}
                            alt={item.name}
                        />

                        <div className="wishlist-info">

                            <h3>{item.name}</h3>

                            <p>₹{item.price}</p>

                            <div className="wishlist-buttons">

                                <button
                                    className="bag-btn"
                                    onClick={() => {
                                        addToCart(item);
                                        setAdded(true);
                                    }}
                                >
                                    {added ? "Added to Bag" : "🛍 Add to Bag"}
                                </button>
                                <button
                                    className="remove-btn"
                                    onClick={() => removeFromWishlist(item.id)}
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    </div>

                ))

            )}

        </div>

    );

}

export default WishlistSidebar;