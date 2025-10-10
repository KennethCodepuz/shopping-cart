import { useOutletContext } from "react-router-dom";
import Card from "./ui/Card";

function Shop() {
  const { failed, data, setCartCount, cart, setCart } = useOutletContext();

  return (
    <>
      <section data-testid='shop-page'>
        {failed ? <div>failed</div> : data.map(item => <Card key={item.id} item={item} setCartCount={setCartCount} cart={cart} setCart={setCart} />)}
      </section>
    </>
  )
}

export default Shop;