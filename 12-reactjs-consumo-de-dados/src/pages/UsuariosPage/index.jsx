import './style.css'


export default function UsuariosPage() {
    // CRIANDO UMA LISTA PARA CARREGAR OS DADOS DO BANCO DE DADOS.
    const [usuarios, setUsuarios] = useState([])

    // FUNÇÃO PARA CARREGAR OS DADOS DOS USUÁRIOS.
    useEffect(() => {
        async function carregarDados() {
            try {
                const response = await api.get('/clientes')
                setUsuarios(response.data)
                
            } catch (error){
                console.log('Erro ao buscar dados dos usuários', error)
            }
        }
        carregarDados()
    }, [])

    return (
        <div>
            <h1>Usuarios cadastrados</h1>
            <p>Consulte os usuários cadastrados no sistema.</p>

            <ul>
                {usuarios.map(usuario => (
                    <li key={usuario.email}>
                        <div>
                        {usuario.nome}
                        {usuario.email}
                        {usuario.telefone}

                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}