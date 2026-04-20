import React, { useEffect, useReducer, useState } from "react";
import Cart from "./cart";
import Product from "./product";
import "./style.css";

let initialState = {
  products: [],
  cart: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_PRODUCT":
      return { ...state, products: action.payload };

    case "ADD_TO_CART":
      let product = action.payload;
      product.quantity = 1;
      product.totalPrice = product.price;
      let updatedCart = [...state.cart, product];

      return { ...state, cart: updatedCart };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload.id),
      };
  }
};

const EcomCart = () => {
  const [loading, setLoading] = useState(false);
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://dummyjson.com/products`);
        const data = await response.json();
        // console.log(data.products);
        dispatch({
          type: "ADD_PRODUCT",
          payload: data.products,
        });
      } catch (error) {
        setLoading(false);
        console.log(error);
      }
    };
    getProducts();
  }, []);

  console.log("state", state);

  const addToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  };

  const removeProduct = (product) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: product,
    });
  };

  return (
    <div className="pc-container">
      <Product products={state.products} addToCart={addToCart} />
      <Cart cart={state.cart} removeProduct={removeProduct} />
    </div>
  );
};

export default EcomCart;
