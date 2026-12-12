
import { BrowserRouter, Route,  Routes } from 'react-router-dom'
import './App.css'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import HomePage from './page/HomePage'
import CadastroPage from './page/CadastroPage'

function App() {
  
  return (
    <>
      <BrowserRouter>
      <Header/>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cadastro" element={<CadastroPage/>} />
        </Routes>

      </main>
      
      </BrowserRouter>
      <Footer/>

    </>
  )
}

export default App
