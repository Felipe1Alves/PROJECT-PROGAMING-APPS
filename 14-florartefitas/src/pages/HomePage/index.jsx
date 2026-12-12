import './styles.css'
import newYearCollection from '../../assets/anonovo.jpg'
import newYearBow from '../../assets/laco-anonovo.jpg'
import newYearBowSet from '../../assets/laço-anonovo2.jpg'
import bowOne from '../../assets/laco1.jpg'
import bowTwo from '../../assets/laco2.jpg'
import workVideoOne from '../../assets/VID-20261211-WA0081.mp4'
import workVideoTwo from '../../assets/VID-20261211-WA0082.mp4'

export function HomePage() {
  return (
    <main>
      <section className="work-section" id="trabalho">
        <div className="section-heading">
          <p className="eyebrow">UM POUQUINHO DOS BASTIDORES</p>
          <h2>Conheça meu trabalho</h2>
          <p>
            Veja de perto o carinho e a dedicação por trás de cada criação.
          </p>
        </div>
        <div className="work-video-grid">
          <video
            className="work-video"
            controls
            playsInline
            preload="metadata"
            poster={bowOne}
            aria-label="Vídeo 1: conheça o trabalho da FlorArteFitas"
          >
            <source src={workVideoOne} type="video/mp4" />
            Seu navegador não consegue reproduzir este vídeo.
          </video>
          <video
            className="work-video"
            controls
            playsInline
            preload="metadata"
            poster={bowTwo}
            aria-label="Vídeo 2: conheça o trabalho da FlorArteFitas"
          >
            <source src={workVideoTwo} type="video/mp4" />
            Seu navegador não consegue reproduzir este vídeo.
          </video>
        </div>
      </section>

      <section className="hero-section" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow">ACESSÓRIOS FEITOS COM CARINHO</p>
          <h1>
            Um laço de carinho
            <span>em cada detalhe.</span>
          </h1>
          <p className="hero-description">
            Peças delicadas, feitas à mão para deixar os dias especiais ainda
            mais encantadores.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#colecao">
              Conheça a coleção <span aria-hidden="true">↗</span>
            </a>
            <a className="text-link" href="#sobre">
              A nossa essência
            </a>
          </div>
          <div className="hero-note">
            <span className="note-mark" aria-hidden="true">✳</span>
            <span>Pequenos detalhes, grandes lembranças.</span>
          </div>
        </div>

        <div className="hero-art" role="img" aria-label="Ilustração de um laço rosa">
          <div className="art-halo" />
          <div className="hero-bow">
            <span className="bow-tail bow-tail-left" />
            <span className="bow-tail bow-tail-right" />
            <span className="bow-loop bow-loop-left" />
            <span className="bow-loop bow-loop-right" />
            <span className="bow-knot" />
          </div>
          <div className="art-label">
            <span>feito à mão</span>
            <strong>com amor</strong>
          </div>
          <span className="art-sparkle sparkle-one" aria-hidden="true">✳</span>
          <span className="art-sparkle sparkle-two" aria-hidden="true">✦</span>
        </div>
      </section>

      <section className="collection-section" id="colecao">
        <div className="year-collection">
          <img
            className="year-collection-cover"
            src={newYearCollection}
            alt="Arte da coleção de Natal e Ano Novo FlorArteFitas"
            loading="lazy"
          />
          <div className="year-collection-content">
            <p className="eyebrow">EDIÇÃO ESPECIAL</p>
            <h2>Coleção de Ano Novo</h2>
            <p className="year-collection-description">
              Laços festivos para celebrar momentos especiais com cor,
              delicadeza e muito brilho.
            </p>
            <div className="seasonal-bow-grid">
              <article className="seasonal-bow-card">
                <img
                  src={newYearBow}
                  alt="Laço vermelho festivo com detalhes dourados"
                  loading="lazy"
                />
                <h3>Laço festivo</h3>
              </article>
              <article className="seasonal-bow-card">
                <img
                  src={newYearBowSet}
                  alt="Conjunto de laços coloridos para as festas de fim de ano"
                  loading="lazy"
                />
                <h3>Laços para celebrar</h3>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="bow-products-section" aria-labelledby="bow-products-title">
        <div className="section-heading">
          <p className="eyebrow">FEITOS À MÃO, UM A UM</p>
          <h2 id="bow-products-title">Conheça os nossos laços</h2>
          <p>Veja de perto cada modelo da coleção.</p>
        </div>
        <div className="bow-products-grid">
          <article className="bow-product-card">
            <img
              src={bowOne}
              alt="Laço 1, modelo artesanal em tons de rosa"
              loading="lazy"
            />
            <div className="bow-product-caption">
              <span>MODELO 01</span>
              <h3>Laço 1</h3>
            </div>
          </article>
          <article className="bow-product-card">
            <img
              src={bowTwo}
              alt="Laço 2, modelo artesanal rosa com acabamento delicado"
              loading="lazy"
            />
            <div className="bow-product-caption">
              <span>MODELO 02</span>
              <h3>Laço 2</h3>
            </div>
          </article>
        </div>
      </section>

      <section className="about-section" id="sobre">
        <div className="about-flower" aria-hidden="true">✿</div>
        <div className="about-copy">
          <p className="eyebrow">A ESSÊNCIA FLORARTEFITAS</p>
          <h2>Feito à mão. Pensado com carinho.</h2>
          <p>
            Acreditamos que um pequeno acessório pode guardar muito afeto.
            Cada laço é criado com atenção aos detalhes, para levar beleza e
            alegria a quem usa e a quem presenteia.
          </p>
          <a className="text-link" href="#colecao">
            Descubra os nossos laços <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="about-stamp">
          <span>feito</span>
          <strong>com amor</strong>
          <span>em cada detalhe</span>
        </div>
      </section>
    </main>
  )
}