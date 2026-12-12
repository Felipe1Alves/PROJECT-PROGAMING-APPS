import { useState } from 'react'
import './styles.css'
import api from '../../services/api'

export default function Cadastrar() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState('')

    async function cadastrarClientes(event) {
        event.preventDefault()
        setMensagem('')
        setErro('')

        try {
            await api.post('/clientes', { nome, email, telefone })
            setNome('')
            setEmail('')
            setTelefone('')
            setMensagem('Cliente cadastrado com sucesso!')

        } catch (error) {
            console.error('Erro ao cadastrar cliente:', error)
            setErro('Não foi possível cadastrar no momento.')
        }
    }

    return (
        <section className="cadastro-page">
            <div className="cadastro-heading">
                <span className="cadastro-eyebrow">GESTÃO DE CLIENTES</span>
                <h1>Novo cliente</h1>
                <p>Preencha os dados abaixo para adicionar um cliente ao seu cadastro.</p>
            </div>

            <form className="cadastro-card" onSubmit={cadastrarClientes}>
                <div className="cadastro-card-heading">
                    <span className="cadastro-icon" aria-hidden="true">+</span>
                    <div>
                        <h2>Dados do cliente</h2>
                        <p>As informações com * são obrigatórias.</p>
                    </div>
                </div>

                <div className="cadastro-fields">
                    <div className="cadastro-field">
                        <label htmlFor="nome">Nome completo <span>*</span></label>
                        <input
                            type="text"
                            id="nome"
                            name="nome"
                            autoComplete="name"
                            onChange={event => setNome(event.target.value)}
                            placeholder="Ex.: Ana Silva"
                            required
                            value={nome}
                        />
                    </div>

                    <div className="cadastro-field">
                        <label htmlFor="email">E-mail <span>*</span></label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            autoComplete="email"
                            onChange={event => setEmail(event.target.value)}
                            placeholder="Ex.: ana@email.com"
                            required
                            value={email}
                        />
                    </div>

                    <div className="cadastro-field">
                        <label htmlFor="telefone">Telefone <span>*</span></label>
                        <input
                            type="tel"
                            id="telefone"
                            name="telefone"
                            autoComplete="tel"
                            onChange={event => setTelefone(event.target.value)}
                            placeholder="Ex.: (71) 98946-4547"
                            required
                            value={telefone}
                        />
                    </div>
                </div>

                <div className="cadastro-card-footer">
                    <p>Revise os dados antes de salvar.</p>
                    <button type="submit">Cadastrar cliente <span aria-hidden="true">→</span></button>
                </div>

                {mensagem && <p className="form-message success" role="status">{mensagem}</p>}
                {erro && <p className="form-message error" role="alert">{erro}</p>}
            </form>
        </section>
    )
}