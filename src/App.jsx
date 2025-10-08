import { useState, useEffect } from 'react'
import './App.css'
import Home from './components/Home'
import Header from './components/Header';
import { useRoutes } from 'react-router';
import { Outlet } from 'react-router';

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
     <Header cartCount={cartCount}/>
     <Outlet context={{cartCount, setCartCount}}/>
    </>
  )
}

export default App
