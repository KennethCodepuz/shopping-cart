import { useState } from 'react'
import './App.css'
import Home from './components/Home'
import Header from './components/Header';
import { useRoutes } from 'react-router';
import AppRoutes from './routing/AppRoutes';

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
     <Header cartCount={cartCount}/>
    </>
  )
}

export default App
