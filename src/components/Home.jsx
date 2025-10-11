import { Link } from "react-router";
import { useState } from "react";

function Home() {

  return (
    <>
      <section data-testid='home-page'>
        <h1>Welcome To Tiendaan!</h1>
        <p>Your go-to destination for quality goods that make you feel good, look good, and live well.</p>
        <Link to='/shop'> 
          <button>
            Shop Now
          </button> 
        </Link>
      </section>
    </>
  )
}

export default Home;