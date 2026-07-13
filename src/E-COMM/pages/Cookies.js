import Products from "../details/Products";
import ProductCard from "../component/ProductCard";
import "./Cookies.css";

function Cookies() {

    const cookies = Products.filter(
        product => product.category === "cookies"
    );

    return (
        <div className="cookies-page">

            <h1>Cookies</h1>

            <div className="cookies-container">

                {cookies.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
    );
}

export default Cookies;
