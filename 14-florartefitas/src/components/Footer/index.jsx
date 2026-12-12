import './styles.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <a className="footer-brand" href="#inicio">
          FlorArte<span>Fitas</span>
        </a>
        <p>Detalhes feitos com carinho para acompanhar histórias especiais.</p>
        <a className="back-to-top" href="#inicio">
          Voltar ao início <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} FlorArteFitas. Todos os direitos reservados.</p>
        <p>Feito com carinho, do começo ao laço.</p>
      </div>
    </footer>
  )
}