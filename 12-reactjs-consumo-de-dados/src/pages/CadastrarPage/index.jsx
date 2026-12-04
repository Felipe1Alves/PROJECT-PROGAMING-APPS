import { useState } from 'react'
import './styles.css'

export default function Cadastrar() {
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState('')

    async function  cadastrarClientes(event) {
        //  Evita que a página seja recarregada quando mudar os dados.
        event.preventDefault()
        setMensagem('')
        setErro('')

        // O código abaixo pode dar erro.
        // O try é para tentar
        // O catch é para capturar o erro e mostrar uma mensagem
        // mais organizada para o usuário.
        try{
            await api.post('/usuarios', {nome, email, telefone})
            setNome('')
            setEmail('')
            setTelefone('')
            setMensagem('Usuário cadastrado com sucesso!')

        } catch (error) {
            console.log('erro ao cadastrar usuário: ', error)
            setErro('Não foi possível cadastrar no momento.')
        }
        
    }

    // Formulário HTML.
    return(
        <div>
            <h1>Cadastrar Clientes</h1>
            <p>Preencha os campos abaixo:</p>

            <form onSubmit={cadastrarClientes}>
                <label htmlFor="nome"Nome completo></label>
                <imput
                    type="text"
                    id='nome'
                    onChange={event => setNome(event.target.value)}
                    placeholder='Ex.:Ana Silva'
                    required
                    value={nome}
                    />

                     <label htmlFor="nome"E-mail></label>
                <imput
                    type="email"
                    id='email'
                    onChange={event => setEmail(event.target.value)}
                    placeholder='Ex.:ana@email.com'
                    required
                    value={email}
                    />

                     <label htmlFor="nome"Telefone></label>
                <imput
                    type="telefone"
                    id='telefone'
                    onChange={event => setTelefone(event.target.value)}
                    placeholder='Ex.:71 98946-4547'
                    required
                    value={telefone}
                    />
                
                <button type='submit'>Cadastra</button>
            </form>
        </div>
    )
}