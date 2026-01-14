import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import io from 'socket.io-client';

const socket = io('http://localhost:3000');

export default function VotePage() {
  const { id } = useParams();
  const [enquete, setEnquete] = useState(null);
  const [opcoes, setOpcoes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:3000/api/enquetes/${id}`) 
      .then(res => {
        setEnquete(res.data);
        setOpcoes(res.data.opcoes);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    socket.on('novo_voto', (dados) => {
      setOpcoes(prev => prev.map(opt => opt.id === dados.idOpcao ? { ...opt, votos: opt.votos + 1 } : opt));
    });
    return () => socket.off('novo_voto');
  }, []);

  const handleVoto = async (idOpcao) => {
    try {
      await axios.post('http://localhost:3000/api/enquetes/votar', { idOpcao });
    } catch (error) {
      alert("Erro ao computar voto.");
    }
  };

  const isAtiva = () => {
    if (!enquete) return false;
    const agora = new Date();
    return agora >= new Date(enquete.data_inicio) && agora <= new Date(enquete.data_final);
  };

  if (loading) return <div className="container">Carregando...</div>;
  if (!enquete) return <div className="container">Enquete não encontrada.</div>;

  const ativa = isAtiva();

  return (
    <div className="container">
      <header>
        <h1>🗳️ Votação</h1>
        <Link to="/" className="btn btn-secondary">Voltar</Link>
      </header>

      <div className="poll-detail-card">
        <h2 style={{marginBottom: '20px'}}>{enquete.titulo}</h2>
        
        {!ativa && <div className="alert-closed">🚫 Votação Encerrada</div>}

        <div>
          {opcoes.map(opcao => (
            <div key={opcao.id} className="vote-option">
              <span>{opcao.texto_opcao}</span>
              <div style={{display: 'flex', alignItems: 'center'}}>
                <span className="vote-count">{opcao.votos} votos</span>
                <button 
                  onClick={() => handleVoto(opcao.id)}
                  disabled={!ativa}
                  className={`btn ${ativa ? 'btn-success' : 'btn-secondary'}`}
                >
                  Votar
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="dates-info">
            <span>Início: {new Date(enquete.data_inicio).toLocaleString()}</span>
            <span>Fim: {new Date(enquete.data_final).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}