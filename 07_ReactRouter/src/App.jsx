import { useState } from 'react'
import React from 'react'
import {Link, NavLink} from 'react-router-dom' //used in place of a tag because a tag makes the whole page refresh
import './App.css'
import Header from './components/Header/Header'
import Footer from './components/Footer/Footer'
import Home from './components/Home/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <Home />
    <Footer />
    </>
  )
}

export default App
