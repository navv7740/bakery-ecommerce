import Products from "../details/Products";
import ProductCard from "../component/ProductCard";
import "./Cupcakes.css";

function Cupcakes() {

    const cupcakes = Products.filter(
        product => product.category === "cupcakes"
    );

    return (
        <div className="cupcakes-page">

            <h1>CupCakes</h1>

            <div className="cupcakes-container">

                {cupcakes.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
    );
}

export default Cupcakes;
