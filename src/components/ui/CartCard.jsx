import { useEffect } from "react";
import styles from '../../styles/CartCard.module.css'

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
      <div className={styles.productWrapper} data-testid='CartCard-page' data-category={product.category}>
        <img className={styles.image} src={product.image} alt={`${product.title} photo`} />
        <h3 className={styles.heading}>{product.title}</h3>
        <div className={styles.price}>${product.price * product.quantity}</div>
        <div className={styles.quantityContainer}>
          <button className={styles.button + ' minusButton'} id={product.id} onClick={decreaseQuantity}>-</button>
          <input className={styles.input} onChange={handleInput} type="text" data-testid='quantity' value={product.quantity} id={product.id}/>
          <button className={styles.button + ' minusButton'} id={product.id} onClick={increaseQuantity}>+</button>
        </div>
      </div>
    </>
  )
}


export default CartCard;