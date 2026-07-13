import Products from "../details/Products";
import ProductCard from "../component/ProductCard";
import "./Bread.css";

function Bread() {

    const bread = Products.filter(
        product => product.category === "bread"
    );

    return (
        <div className="bread-page">

            <h1>Bread</h1>

            <div className="bread-container">

                {bread.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
    );
}

export default Bread;
