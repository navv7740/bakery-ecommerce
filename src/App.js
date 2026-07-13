import './App.css';
import Navbar from "./E-COMM/component/Navbar";
import Home from "./E-COMM//pages/Home";
import Cakes from "./E-COMM//pages/Cakes";
import Cheesecakes from "./E-COMM//pages/Cheesecakes";
import Cookies from "./E-COMM//pages/Cookies";
import Bread from "./E-COMM//pages/Bread";
import Cupcakes from "./E-COMM//pages/Cupcakes";
import Cart from "./E-COMM//pages/Cart";
import Wishlist from "./E-COMM//pages/Wishlist";
import Description from "./E-COMM//pages/Description";
import { WishlistProvider } from "./Context/WishlistContext";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from './Context/CartContext';

function App() {
  return (
    <CartProvider>
      <WishlistProvider>
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/home" element={<Home />} />

        <Route path="/cakes" element={<Cakes />} />

        
        <Route path="/cheesecakes" element={<Cheesecakes />} />

        <Route path="/cookies" element={<Cookies />} />

        <Route path="/bread" element={<Bread />} />

        <Route path="/cupcakes" element={<Cupcakes />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/product/:id" element={<Description />} />

      </Routes>

    </BrowserRouter>
    </WishlistProvider>
    </CartProvider>
  );
}

export default App;