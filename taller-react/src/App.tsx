import { useState } from 'react'
import './App.css'
import Saludo from './components/Saludo'
import Like from './components/Like'
import Commentario from './components/Comment'
import Form from './components/Form'
import Clock from './components/Clock'
import ProductCantidad from './components/ProductCantidad'
import PostComments from './components/PostComent'
import Follow from './components/Follow'
import Shopping from './components/Shopping'
import Category from './components/Category'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      < Saludo username="Alex" />
      < Like />
      < Commentario />
      < Form />
      < Clock />
      < ProductCantidad />
      < PostComments />
      < Follow />
      < Shopping />
      < Category />
      
      
    </>
  );
}

export default App
