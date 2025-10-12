import { Link } from "react-router";
import { useState } from "react";
import styles from '../styles/Home.module.css'

function Home() {

  return (
    <>
      <section data-testid='home-page' className={styles.section}>
        <h1 className={styles.heading}>
          Welcome To Tiendaan
          </h1>
        <p className={styles.para}>Your go-to destination for quality goods that make you feel good, look good, and live well.</p>
        <Link to='/shop' className={styles.toShop}> 
          <button className={styles.shopBtn}>
            Shop Now
          </button> 
        </Link>
      </section>
    </>
  )
}

export default Home;