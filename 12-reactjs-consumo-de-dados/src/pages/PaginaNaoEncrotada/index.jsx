import './style.css'
import paginaNaoEncontrada from '../../assets/pagina-nao-encontrada.jpg'
import { Link } from 'react-router-dom'

export default function PaginaNaoEncrontrada() {
    return (
        <div>
            <h1>Página não encontrada</h1>]
            <img src={paginaNaoEncontrada} alt="Página não encontrada" />

            <Link to= '/' >Voltar para página inicial</Link>
        </div>
    )
}