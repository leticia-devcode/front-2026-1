import avatar from '../assets/avatar.svg';
import { useAuth } from '../contexts/AuthContext.jsx';

function Topbar(props) {
  const { usuario } = useAuth();
  const nomeExibicao = usuario?.nome || usuario?.email || "Usuário";

  return (
    <main className='m-4 mt-8'>
    
        <header className='flex justify-between items-center'>
          <div>
            <p className='text-sm text-gray-500'>Logado como {nomeExibicao}</p>
            <h1 className='font-bold text-lg'>{props.titulo}</h1>
          </div>
          <img src={avatar} alt="imagem do avatar" />
        </header>

        <h2 className='mt-8 flex justify-between items-center font-bold'>{props.subtitulo}</h2>

    </main>
    );

}

export default Topbar;