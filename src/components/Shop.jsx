import { useOutletContext } from "react-router";


function Shop() {
  const { cartCount, setCartCount} = useOutletContext();

  return (
    <>
      <section data-testid='shop-page'>Shop!</section>
    </>
  )
}

export default Shop;