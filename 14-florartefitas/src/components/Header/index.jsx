import './styles.css'
import logoImage from '../../assets/logo.png.jpg'

export default function Header() {
  return (
    <header className="site-header">
      <div className="announcement">
        Laços feitos à mão para momentos especiais
      </div>
      <div className="header-content">
        <div className="brand-contact-group">
          <a className="brand-logo-crop" href="#inicio" aria-label="FlorArteFitas - início">
            <img src={logoImage} alt="" />
          </a>
          <div className="header-contact" aria-label="Contato">
            <a href="mailto:florartesfita80@gmail.com">
              <span aria-hidden="true">@</span>
              florartesfita80@gmail.com
            </a>
            <a href="tel:+5571985213339">
              <span aria-hidden="true">☎</span>
              (71) 98521-3339
            </a>
          </div>
        </div>
        <nav className="main-nav" aria-label="Navegação principal">
          <a href="#inicio">Início</a>
          <a href="#trabalho">Meu trabalho</a>
          <a href="#colecao">Coleção</a>
          <a href="#sobre">Nossa essência</a>
        </nav>
        <a className="header-cta" href="#colecao">
          Ver coleção <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}