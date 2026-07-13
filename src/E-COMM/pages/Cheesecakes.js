import Products from "../details/Products";
import ProductCard from "../component/ProductCard";
import "./Cheesecakes.css";

function Cheesecakes() {

    const cheesecakes = Products.filter(
        product => product.category === "cheesecakes"
    );

    return (
        <div className="cheesecakes-page">

            <h1>Cheesecakes</h1>

            <div className="cheesecakes-container">

                {cheesecakes.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
    );
}

export default Cheesecakes;