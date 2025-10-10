import { useState } from 'react';
import star from '../../../public/star.png'
import { useOutletContext } from 'react-router';

function Card({ item, setCartCount, cart, setCart }) {
  
  const [quantity, setQuantity] = useState(1)

  function increaseCartCount() {
    setCartCount(prev => cart.length);
  }

  function handleAddToCartClick() {
    const productItem = item;
    setCart([
      ...cart,
      {...productItem, quantity: quantity}
    ])
    increaseCartCount();
  }

  function handleChange(e) {
    const toInt = parseInt(e.target.value);
    setQuantity(toInt);
  }

  return (
    <>
      <div data-testid='product-card' data-category={item.category}>
        <img src={item.image} alt={`${item.image} image`} />
        <h3>{item.title}</h3>
        <p>${item.price}</p>
        <div><img src={star} alt="" />{item.rating.rate}({item.rating.count})</div>
        <div>
          <div>
            <button onClick={() => setQuantity(prev => prev - 1 <= 1 ? 1 : prev - 1)}>-</button>
            <input onChange={handleChange} type="text" data-testid='quantity' value={quantity}/>
            <button onClick={() => setQuantity(prev => prev + 1)}>+</button>
          </div>
          <button onClick={handleAddToCartClick}>Add to Cart</button>
        </div>
      </div>
    </>
  )
}

export default Card;