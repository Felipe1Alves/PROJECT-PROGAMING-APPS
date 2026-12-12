
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import HomePage from './pages/HomePage'
import Cadastrar from './pages/CadastrarPage'
import UsuariosPage from './pages/UsuariosPage'
import PaginaNaoEncrontrada from './pages/PaginaNaoEncrotada'


function App() {


    return (
    <>
      <BrowserRouter>
      <Cabecalho/>
      <main>
        <Routes>

        <Route path='/'element={<HomePage />}/>
        <Route path='/cadastrar' element ={<Cadastrar />}/>
        <Route path='/clientes' element ={<UsuariosPage />}/>
        <Route path='*'element ={<PaginaNaoEncrontrada />}/>
  
        </Routes>
      </main>
      

      </BrowserRouter>

    </>
  )
}

export default App
