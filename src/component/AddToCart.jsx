import React, { useState, useEffect } from 'react';
import './cart.css';  
import productsDetails from '../data/productsDetails.js';


const AddToCart = () => {
  const [details, setDetails] = useState([]);
  const [cart, setCart] = useState([]);
  const [count, setCount] = useState(0);
  //const[price ,setPrice] = useState(null);

  useEffect(() => {
    setDetails(productsDetails);
  }, []);

  const onAddToCart = (id) => {
    const productToAdd = productsDetails.find((product) => product.id === id);
    if (productToAdd) {
      setCart((cart) => [...cart, productToAdd]);
      setCount((count) => count + 1);
    }
  };

  const onRemove = (id) => {
    const DeleteItems = cart.filter((product) => product.id !== id);
    setCart(DeleteItems);
    setCount((count) => count - 1);
  };

  return (
    <div className="products-container">
      <div className="product-list">
        {details &&
          details.length > 0 &&
          details.map((product) => (
            <div className="product-item" key={product.id}>
              <h3>{product.productname}</h3>
              {product.productimage ?  <img src={product.productimage} alt={product.productname} /> : " "}
              <p>Price: {product.productprice}</p>
              <p>Rating: {product.rating}</p>
              <button
                className="add-button"
                type="button"
                onClick={() => onAddToCart(product.id)}
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
</svg>

              </button>
            </div>
          ))}
      </div>
      <div className="cart-section">
        <b className="cart-title">ADDED TO CART:</b>
        <div className="cart-count">
          Added to cart items: <span>{count}</span>
        </div>
        <ul className="cart-list">
          {cart.map((item, index) => (
            <li className="cart-item" key={index}>
            {item.productimage ? <img src={item.productimage} alt={item.productname} /> : " " }
              <h4>Brand Name: {item.productname}</h4>
              <h4>Price in INR: {item.productprice}</h4>
              <h4>Rating: {item.rating}</h4>
              <button
                className="delete-button"
                type="button"
                onClick={() => onRemove(item.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
};

export default AddToCart;
