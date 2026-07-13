import "./Navbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import CartSidebar from "./CartSidebar";
import Products from "../details/Products";
import SearchResults from "./SearchResults";
import WishlistSidebar from "./WishlistSidebar";

function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredProducts = Products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <nav className="navbar">

        <div className="logo">
          Crumbs&Co.
        </div>

        <ul className="navbar-links">

          <li><Link to="/home">Home</Link></li>

          <li><Link to="/cakes">Cakes</Link></li>

          <li><Link to="/cheesecakes">Cheesecakes</Link></li>

          <li><Link to="/cookies">Cookies</Link></li>

          <li><Link to="/bread">Bread</Link></li>

          <li><Link to="/cupcakes">Cupcakes</Link></li>

        </ul>

        <div className="sidebar">

          <div className="search-box">

            <input
              type="text"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <i className="fa-brands fa-sistrix"></i>
          </div>
          {search && (

            <SearchResults

              results={filteredProducts}

              closeSearch={() => setSearch("")}

            />

          )}
          <i
            className="fa-regular fa-heart"
            onClick={() => setIsWishlistOpen(true)}
            style={{ cursor: "pointer" }}
          ></i>

          <i
            className="fa-solid fa-bag-shopping"
            onClick={() => setIsCartOpen(true)}
            style={{ cursor: "pointer" }}
          ></i>
        </div>
      </nav>

      <WishlistSidebar
        isOpen={isWishlistOpen}
        closeWishlist={() => setIsWishlistOpen(false)}
      />

      <CartSidebar
        isOpen={isCartOpen}
        closeCart={() => setIsCartOpen(false)}
      />

    </>
  );
}

export default Navbar;