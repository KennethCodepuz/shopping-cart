import { useState, useEffect } from 'react'
import './App.css'
import Home from './components/Home'
import Header from './components/Header';
import { useRoutes } from 'react-router';
import { Outlet } from 'react-router';

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [data, setData] = useState([]);
  const [failed, setFailed] = useState(false);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const url = 'https://fakestoreapi.com/products'

    const fetchData = async () => {
      try {
        const response = await fetch(url);

        if(!response.ok) {
          throw new Error(`Response status: ${response.status}`)
        }

        const data = await response.json();
        setData(data);
        setFailed(false);
      }catch(err) {
        setFailed(true);
        console.error(err.message);
      }
    }
    
    fetchData();
  }, []);

  useEffect(() => {
    const increaseCartCount = () => {
      const quantity = cart.reduce((acc, current) => acc + current.quantity, 0)
      setCartCount(quantity)
    }

    increaseCartCount();
  }, [cart])

  
  return (
    <>
     <Header cartCount={cartCount}/>
     <Outlet context={{cartCount, setCartCount, data, failed, cart, setCart}}/>
    </>
  )
}

export default App
