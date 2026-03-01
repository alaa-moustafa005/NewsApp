import React, { useContext, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer';
import News from './pages/News'
import { ThemeContext } from './context/ThemeContext'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const App = () => {
  const [articles, setArticles] = useState([])
  const [country, setCountry] = useState('us')
  const { theme } = useContext(ThemeContext)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])
  
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar setArticles={setArticles} country={country} setCountry={setCountry} />
        <main className="flex-1">
          <Routes>
            <Route path='/' element={<News country={country} category='general' articles={articles} setArticles={setArticles} />}></Route>
            <Route path='/business' element={<News country={country} category='business' articles={articles} setArticles={setArticles} />}></Route>
            <Route path='/entertainment' element={<News country={country} category='entertainment' articles={articles} setArticles={setArticles} />}></Route>
            <Route path='/general' element={<News country={country} category='general' articles={articles} setArticles={setArticles} />}></Route>
            <Route path='/health' element={<News country={country} category='health' articles={articles} setArticles={setArticles} />}></Route>
            <Route path='/science' element={<News country={country} category='science' articles={articles} setArticles={setArticles} />}></Route>
            <Route path='/sports' element={<News country={country} category='sports' articles={articles} setArticles={setArticles} />}></Route>
            <Route path='/technology' element={<News country={country} category='technology' articles={articles} setArticles={setArticles} />}></Route>
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App