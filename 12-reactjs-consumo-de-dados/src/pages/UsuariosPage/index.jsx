import { useEffect, useState } from 'react'
import './style.css'
import api from '../../services/api'


export default function UsuariosPage() {
    const [usuarios, setUsuarios] = useState([])
    const [carregando, setCarregando] = useState(true)
    const [erro, setErro] = useState('')

    useEffect(() => {
        async function carregarDados() {
            try {
                const response = await api.get('/clientes')
                setUsuarios(response.data)
            } catch (error) {
                console.error('Erro ao buscar dados dos clientes:', error)
                setErro('Não foi possível carregar os clientes. Tente novamente mais tarde.')
            } finally {
                setCarregando(false)
            }
        }
        carregarDados()
    }, [])

    return (
        <section className="clientes-page">
            <div className="clientes-heading">
                <div>
                    <span className="clientes-eyebrow">SUA BASE DE CONTATOS</span>
                    <h1>Clientes cadastrados</h1>
                    <p>Consulte as informações dos clientes salvos no sistema.</p>
                </div>
                <span className="clientes-count" aria-label={`${usuarios.length} clientes`}>
                    <strong>{usuarios.length}</strong>
                    <span>{usuarios.length === 1 ? 'cliente' : 'clientes'}</span>
                </span>
            </div>

            {erro && <p className="clientes-feedback error" role="alert">{erro}</p>}
            {carregando && <p className="clientes-feedback" role="status">Carregando clientes...</p>}
            {!carregando && !erro && usuarios.length === 0 && (
                <div className="clientes-empty">
                    <span aria-hidden="true">+</span>
                    <h2>Nenhum cliente por aqui ainda</h2>
                    <p>Quando você cadastrar um cliente, ele aparecerá nesta lista.</p>
                </div>
            )}
            {!erro && usuarios.length > 0 && (
                <ul className="clientes-list">
                    {usuarios.map((usuario, index) => {
                        const nome = usuario.nome || usuario['nome '] || 'Cliente sem nome'

                        return (
                            <li className="cliente-card" key={usuario.email || `${nome}-${index}`}>
                                <span className="cliente-avatar" aria-hidden="true">
                                    {nome.charAt(0).toUpperCase()}
                                </span>
                                <div className="cliente-info">
                                    <h2>{nome}</h2>
                                    <a href={`mailto:${usuario.email}`}>{usuario.email || 'E-mail não informado'}</a>
                                </div>
                                <div className="cliente-telefone">
                                    <span>TELEFONE</span>
                                    <p>{usuario.telefone || 'Não informado'}</p>
                                </div>
                            </li>
                        )
                    })}
                </ul>
            )}
        </section>
    )
}