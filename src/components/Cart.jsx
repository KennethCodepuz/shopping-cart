import { useOutletContext } from "react-router";
import { Link } from "react-router";
import CartCard from "./ui/CartCard";
import { useEffect } from "react";

function Cart() {
  const { cart, cartCount, setCartCount, setCart } = useOutletContext();

  useEffect(() => {
    const filtered = cart.filter(prod => prod.quantity !== 0);
    // Prevent re-render loop by checking if content actually changed
    if (filtered.length !== cart.length) {
      setCart(filtered);
    }
  }, [cart]);

  return (
    <>
      <section data-testid='cart-page'>
        { cart.length <= 0 ? 
        <>
          <h1>Your Cart is Empty</h1>
          <p>Add some products to get started</p>
          <button><Link to='/shop'>Shop Now!</Link></button>
        </>
        :
        cart.map(item => <CartCard key={item.id} product={item} setCart={setCart} cart={cart} />)
        }
      </section>
    </>
  )
}

export default Cart;