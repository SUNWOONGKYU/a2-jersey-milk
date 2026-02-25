import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Products from './components/Products'
import Features from './components/Features'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="w-full">
      <Header />
      <Hero />
      <Intro />
      <Products />
      <Features />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
