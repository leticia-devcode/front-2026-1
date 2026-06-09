import {useEffect, useState} from 'react';
import {Link, useNavigate} from 'react-router';
import {listar, remover} from '../services/produtoService';

function Listagem() {
    const [erro, setErro] = useState();
    const [dados, setDados] = useState([]);
    const navigate = useNavigate();

        const trataRemover = async (produto) => {
            await remover(produto)
            setDados(dados.filter((item) => item.id != produto.id));
        }


    useEffect(() => {
        const carregar = async () => {
            try {
                const resposta = await listar();
                setDados(resposta);
            } catch (error) {
                setErro(error.message);
            }
        }
        carregar();
    }, []);

    return (
    <>
     
    <h1>Listagem de Produtos</h1>
    <button onClick={() => navigate('/produtos/novo')}>Adicionar Produto</button>
    <table>
        <thead>
            <tr>
                <th>Nome do produto</th>
                <th>Preço</th>
                <th>Unidade</th>
                <th>Açóes</th>
            </tr>
        </thead>
        <tbody>
            {dados.map((item) => (
                <tr key={item.id}>
                    <td>{item.nome}</td>
                    <td>{item.preco}</td>
                    <td>{item.unidade}</td>
                    <td> 
                        <Link to={`/produtos/editar/${item.id}`}>Editar</Link>
                        <Link to="/produtos" onClick={() =>trataRemover(item)}>Remover</Link>
                    </td>
                </tr>
            ))}
        </tbody>
    </table>
    </>
    );
};

export default Listagem;