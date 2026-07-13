import { Link } from "react-router-dom";
import "./SearchResults.css";

function SearchResults({ results, closeSearch }) {

    if(results.length === 0) return null;

    return (

        <div className="search-results">

            {results.map(product => (

                <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    className="search-item"
                    onClick={closeSearch}
                >

                    <img
                        src={product.images[0]}
                        alt={product.name}
                    />

                    <div>

                        <h4>{product.name}</h4>

                        <p>₹{product.price}</p>

                    </div>

                </Link>

            ))}

        </div>

    );

}

export default SearchResults;