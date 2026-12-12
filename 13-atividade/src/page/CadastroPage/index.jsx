import { useState } from 'react'
import './styles.css'
import api from '../../services/api'

export default function CadastroPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [idade, setIdade] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function cadastrarCliente(event) {
    // Evita que a página seja recarregada quando mudar os dados.
    event.preventDefault()
    setMensagem('')
    setErro('')

    // O código abaixo pode dar erro.
    // O try é para tentar
    // O catch é para capturar o erro e mostrar uma mensagem
    // mais organizada para o usuário.
    try {
      await api.post('/alunos', { nome, email, telefone,idade })
      setNome('')
      setEmail('')
      setTelefone('')
      setIdade('')
      setMensagem('Usuário cadastrado com sucesso!')
    } catch (error) {
      console.log('Erro ao cadastrar usuário: ', error)
      setErro('Não foi possível cadastrar no momento.')
    }
  }

  // Formulário HTML.
  return (
    <section className="cadastrar-page">
      <header className="page-heading">
        <span className="page-eyebrow">Novo registro</span>
        <h1>Cadastrar cliente</h1>
        <p>Preencha os campos abaixo para adicionar um cliente.</p>
      </header>

      <form className="cadastro-form" onSubmit={cadastrarCliente}>
        <div className="campo-form">
          <label htmlFor="nome">Nome completo</label>
          <input
            type="text"
            id='nome'
            onChange={event => setNome(event.target.value)}
            placeholder='Ex.: Ana Silva'
            required
            value={nome}
          />
        </div>

        <div className="campo-form">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id='email'
            onChange={event => setEmail(event.target.value)}
            placeholder='Ex.: ana@email.com'
            required
            value={email}
          />
        </div>

        <div className="campo-form">
          <label htmlFor="telefone">Telefone</label>
          <input
            type="tel"
            id='telefone'
            onChange={event => setTelefone(event.target.value)}
            placeholder='Ex.: 71 98946-4547'
            required
            value={telefone}
          />
        </div>

        <div className="campo-form">
          <label htmlFor="idade">Idade</label>
          <input
            type="number"
            id='idade'
            onChange={event => setIdade(event.target.value)}
            placeholder='Ex.: 25'
            required
            value={idade}
          />
        </div>

        <button type='submit'>Cadastrar aluno</button>
        {mensagem && <p className="form-message success" role="status">{mensagem}</p>}
        {erro && <p className="form-message error" role="alert">{erro}</p>}
      </form>
    </section>
  )
}