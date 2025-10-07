import { Link } from "react-router";
import { useState } from "react";

function Header({ cartCount, }) {
  

  return (
    <>
      <header>
        <h1>Tiendaan!</h1>
        <nav>
          <ul>
            <li><button><Link to='home'>Home</Link></button></li>
            <li><button><Link to='shop'>Shop</Link></button></li>
            <li><button><Link to='cart'>Cart({cartCount})</Link></button></li>
          </ul>
        </nav>
      </header>
    </>
  )
}

export default Header;