import { useContext } from "react";
import { CartContext } from "../../Context/CartContext";
import "./CartSidebar.css";

function CartSidebar({ isOpen, closeCart }) {

    const {
        cart,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        totalPrice
    } = useContext(CartContext);

    return (

        <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>

            <div className="cart-header">

                <h2>My Bag</h2>

                <button onClick={closeCart}>✕</button>

            </div>

            {cart.length === 0 ? (

                <p className="empty-cart">Your bag is empty.</p>

            ) : (

                <>
                    {cart.map(item => (

                        <div className="cart-item" key={item.id}>

                            <img
                                src={item.images[0]}
                                alt={item.name}
                            />

                            <div className="cart-info">

                                <h4>{item.name}</h4>

                                <p>₹{item.price}</p>

                                <div className="quantity">

                                    <button
                                        onClick={() => decreaseQuantity(item.id)}
                                    >
                                        −
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                    >
                                        +
                                    </button>

                                </div>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeItem(item.id)}
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                    <div className="cart-footer">

                        <h3>Total : ₹{totalPrice}</h3>

                        <button
                            className="buy-btn"
                            onClick={() => alert("Thank you for shopping with Crumbs&Co. ❤️")}
                        >
                            Buy
                        </button>

                    </div>

                </>

            )}

        </div>

    );

}

export default CartSidebar;