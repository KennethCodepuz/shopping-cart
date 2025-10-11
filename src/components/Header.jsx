import { Link } from "react-router";
import { useState } from "react";
import styles from '../styles/Header.module.css'
import hamburger from '../../public/hamburger.png'

function Header({ cartCount, }) {
  const [ open, setOpen ] = useState(false);

  function showDropDown() {
    setOpen(prev => !prev);
  }

  return (
    <>
      <header className={styles.header}>
        <h1 className={styles.heading}>Tiendaan</h1>
        <nav className={styles.navBar}>
          <button onClick={showDropDown} className={styles.dropdownBtn}><img src={hamburger} alt="dropdown lines photo" /></button>
          <ul className={styles.list + ` | ${open ? styles.show : ''}`}>
            <li><Link className={styles.nav} to='/'>Home</Link></li>
            <li><Link className={styles.nav} to='shop'>Shop</Link></li>
            <li><Link className={styles.nav} to='cart'>Cart({cartCount})</Link></li>
          </ul>
        </nav>
      </header>
    </>
  )
}

export default Header;