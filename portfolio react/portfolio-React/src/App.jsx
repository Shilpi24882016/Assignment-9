import React from 'react'
import './App.css'
import Header from './component/Header'
import Content from './component/About'
import Footer from './component/Footer'
import Education from './component/Education'
import Project from './component/Project'
function App() {
  return (
    <div>
      <Header/>
      <hr/>
      <Content/>
      <hr/>
      <Education/>
      <hr/>
      <Project/>
      <Footer/>
    </div>
  )
}

export default App
