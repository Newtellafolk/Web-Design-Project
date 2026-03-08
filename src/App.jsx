import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"

import Home from "./pages/Home"
import Blog from "./pages/Blogs"
import Category from "./pages/Category"
import Article from "./pages/Article"
import Contact from "./pages/Contact"
import Community from "./pages/Community"
import AboutUs from "./pages/AboutUs"

function App() {

  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/blog" element={<Blog />} />

        <Route path="/category/:name" element={<Category />} />

        <Route path="/article/:id" element={<Article />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/community" element={<Community />} />

        <Route path="/about" element={<AboutUs />} />

      </Routes>

      <Footer />

    </BrowserRouter>

  )

}

export default App