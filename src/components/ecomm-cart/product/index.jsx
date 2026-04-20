import React from "react";
import "./product.css";

const Product = ({ products, addToCart }) => {
  return (
    <div className="productContainer">
      {products.map((product) => {
        return (
          <div className="product-wrapper">
            <img src={product.thumbnail} alt="" width="100%" height={300} />

            <div className="productDetails">
              <div>{product.title}</div>
              <div>{product.price}</div>
            </div>
            <div>
              <button
                className="add-product"
                onClick={() => addToCart(product)}
              >
                Add To Cart
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Product;
