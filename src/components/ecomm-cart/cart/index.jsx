import React from "react";
import "./cart.css";

const Cart = ({ cart, removeProduct }) => {
  return (
    <div className="cartContainer">
      <h2>CART</h2>
      {cart.length === 0 && <p>Cart is Empty</p>}

      {cart.map((item) => {
        return (
          <div className="cart-wrapper">
            <img width="100%" src={item.thumbnail} alt="" />
            <div className="cart-info">
              <div>{item.title}</div>
            </div>
            <div className="right">
              <div className="cart-action">+</div>
              <div>{item.quantity}</div>
              <div className="cart-action">-</div>
              <div>{item.totalPrice}</div>
            </div>
            <button
              className="remove-product"
              onClick={() => removeProduct(item)}
            >
              Remove
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Cart;
