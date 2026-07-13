import Products from "../details/Products";
import ProductCard from "../component/ProductCard";

import "./Cakes.css";

function Cakes() {

    const cakes = Products.filter(
        product => product.category === "cakes"
    );

    return (
        <div className="cakes-page">

            <h1>Cakes</h1>

            <div className="cakes-container">

                {cakes.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}

            </div>

        </div>
    );
}

export default Cakes;









// import Products from "../details/Products";
// import ProductCard from "../component/ProductCard";
// import "./Cakes.css";

// function Cakes() {

//     const cakes = Products.filter(
//         product => Products.category === "cakes"
//     );

//     return (
//         <div className="cakes-page">

//             <h1>Cakes</h1>

//             <div className="cakes-container">

//                 {cakes.map(product => (
//                     <ProductCard
//                         key={Products.id}
//                         Product={Products}
//                     />
//                 ))}

//             </div>

//         </div>
//     );
// }

// export default Cakes;