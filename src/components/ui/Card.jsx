import { useState } from 'react';
import star from '../../../public/star.png'
import { useOutletContext } from 'react-router';
import styles from '../../styles/Card.module.css'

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
      <div data-testid='product-card' data-category={item.category} className={styles.productContainer}>
        <div className={styles.imageContainer}>
          <img className={styles.img} src={item.image} alt={`${item.image} image`} />
        </div>
        <h4 className={styles.heading4}>{item.title}</h4>
        <p className={styles.price}>${item.price}</p>
        <div className={styles.review}><img className={styles.stars} src={star} alt="stars photo" />{item.rating.rate}({item.rating.count})</div>
        <div className={styles.buttonsContainer}>
          <div className={styles.quantityContainer}>
            <button className={styles.button + ' minusButton'} onClick={() => setQuantity(prev => prev - 1 <= 1 ? 1 : prev - 1)}>-</button>
            <input className={styles.input} onChange={handleChange} type="text" data-testid='quantity' value={quantity}/>
            <button className={styles.button + ' plusButton'} onClick={() => setQuantity(prev => prev + 1)}>+</button>
          </div>
          <button className={styles.addToCart} onClick={handleAddToCartClick}>Add to Cart</button>
        </div>
      </div>
    </>
  )
}

export default Card;