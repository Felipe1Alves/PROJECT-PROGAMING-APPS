
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import HomePage from './pages/HomePage'


function App() {


  return (
    <>
      <BrowserRouter>
      <Cabecalho/>
      <main>
        <Route path={'/'element={<HomePage />}/>
        <Route path={'/cadastrar' ={<CadastrarPage />}/>
        <Route path={'/cadastrar' ={<CadastrarPage />}/>
        <Route path={'/cadastrar' ={<CadastrarPage />}/>

      </main>
      

      </BrowserRouter>

    </>
  )
}

export default App
