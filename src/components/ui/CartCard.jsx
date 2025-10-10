import { useEffect } from "react";

function CartCard({ product, setCart, cart }) {

  function decreaseQuantity(e) {
    setCart(prev => prev.map(prod => prod.id === parseInt(e.target.id) ? {...prod, quantity: prod.quantity - 1} : prod));
  }

  function increaseQuantity(e) {
    setCart(prev => prev.map(prod => prod.id === parseInt(e.target.id) ? {...prod, quantity: prod.quantity + 1} : prod));
  }

  function handleInput(e) {
    const value = e.target.value;
    setCart(prev => prev.map(prod => prod.id === parseInt(e.target.id) ? {...prod, quantity: value} : prod));
  }

  
  return (
    <>
      <div data-testid='CartCard-page' data-category={product.category}>
        <img src={product.image} alt={`${product.title} photo`} />
        <h3>{product.title}</h3>
        <div>{product.price}</div>
        <div>
          <button id={product.id} onClick={decreaseQuantity}>-</button>
          <input onChange={handleInput} type="text" data-testid='quantity' value={product.quantity} id={product.id}/>
          <button id={product.id} onClick={increaseQuantity}>+</button>
        </div>
      </div>
    </>
  )
}


export default CartCard;