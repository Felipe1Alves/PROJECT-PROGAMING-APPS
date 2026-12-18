import { useState } from 'react'
import api from '../../services/api'
import './styles.css'

export default function CadastrarPage() {
  const [nome, setNome] = useState('')
  const [sobrenome, setSobrenome] = useState('')
  const [idade, setIdade] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [cep, setCep] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setMensagem('')
    setErro('')

    try {
      await api.post('/usuarios', { nome, sobrenome, idade, email, telefone, cep })
      setNome('')
      setSobrenome('')
      setIdade('')
      setEmail('')
      setTelefone('')
      setCep('')
      setMensagem('Usuário cadastrado com sucesso.')
    } catch (error) {
      console.error('Erro ao cadastrar usuário:', error)
      setErro('Não foi possível cadastrar. Verifique se o servidor está em execução e tente novamente.')
    }
  }

  return (
    <section className='cadastro-page'>
      <div className='cadastro-heading'>
        <span className='cadastro-eyebrow'>SENAI · BAHIA</span>
        <h1>Cadastrar usuário</h1>
        <p>Preencha os dados abaixo para adicionar um usuário à lista.</p>
      </div>

      <form className='cadastro-form' onSubmit={handleSubmit}>
        <label htmlFor='nome'>Nome </label>
        <input
          autoComplete='name'
          id='nome'
          onChange={event => setNome(event.target.value)}
          placeholder='Ex.: Ana'
          required
          value={nome}
        />

        <label htmlFor='sobrenome'>Sobrenome</label>
        <input
          autoComplete='last-name'
          id='sobrenome'
          onChange={event => setSobrenome(event.target.value)}
          placeholder='Ex.: Silva'
          required
          value={sobrenome}
        />
        

        <label htmlFor='idade'>Idade</label>
        <input
          autoComplete='age'
          id='idade'
          onChange={event => setIdade(event.target.value)}
          placeholder='Ex.: 25'
          required
          type='number'
          value={idade}


        />
        <label htmlFor='email'>Email</label>
        <input
          autoComplete='email'
          id='email'
          onChange={event => setEmail(event.target.value)}
          placeholder='nome@exemplo.com'
          required
          type='email'
          value={email}
        />

        <label htmlFor='telefone'>Telefone</label>
        <input
          autoComplete='tel'
          id='telefone'
          onChange={event => setTelefone(event.target.value)}
          placeholder='(71) 99123-4567'
          required
          type='tel'
          value={telefone}
        />
        
        <label htmlFor='cep'>CEP</label>
        <input
          autoComplete='postal-code'
          id='cep'
          onChange={event => setCep(event.target.value)}
          placeholder='00000-000'
          required
          type='text'
          value={cep}
        />

        <button type='submit'>Cadastrar usuário</button>

        {mensagem && <p aria-live='polite' className='cadastro-feedback sucesso'>{mensagem}</p>}
        {erro && <p aria-live='assertive' className='cadastro-feedback erro'>{erro}</p>}
      </form>
    </section>
  )
}