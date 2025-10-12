import { useOutletContext } from "react-router-dom";
import Card from "./ui/Card";
import styles from '../styles/Shop.module.css'

function Shop() {
  const { failed, data, setCartCount, cart, setCart } = useOutletContext();

  return (
    <>
      <section data-testid='shop-page' className={styles.productCard}>
        <h1 className={styles.heading}>Our Products</h1>
        <div className={styles.productsContainer}>
          {failed ? <div>No Products Available</div> : data.map(item => <Card key={item.id} item={item} setCartCount={setCartCount} cart={cart} setCart={setCart} />)}
        </div>
      </section>
    </>
  )
}

export default Shop;