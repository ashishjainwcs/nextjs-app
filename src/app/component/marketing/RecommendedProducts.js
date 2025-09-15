
import Product from "../catalog/products/Product";


function RecommendedProducts(props) {


    return <>

        <h1> Recommended Products </h1>
        <div className="row row-cols-1 row-cols-md-3 g-4">
            {props.recommendedProducts.map((product, index) => (
                index < 3 &&
                <Product key={index} productProp={product} indexProp={index}  />

            ))
            }
        </div>
    </>
}

export default RecommendedProducts;