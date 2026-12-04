import './styles.css'

export default function Rodape () {
    const anoAtual = new Date().getFullYear()

    return (
        <footer>
            <p>&copy;{anoAtual} Todos os direitos reservados.</p>
            <p>SENAI - Bahia</p>
        </footer>
    )
}