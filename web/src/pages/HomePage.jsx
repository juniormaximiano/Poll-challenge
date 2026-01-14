import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function HomePage() {
  const [enquetes, setEnquetes] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/enquetes')
      .then(response => {
        setEnquetes(response.data);
      })
      .catch(error => {
        console.error("Erro ao buscar enquetes:", error);
        alert("Erro de conexão com o Backend!");
      });
  }, []);

  const formatarData = (dataISO) => {
    return new Date(dataISO).toLocaleString('pt-BR');
  };

  const getStatusClass = (status) => {
    if (status === 'Não iniciada') return 'nao-iniciada';
    if (status === 'Finalizada') return 'finalizada';
    return 'em-andamento';
  };

  return (
    <div className="container">
      <header>
        <h1>🗳️ Enquetes</h1>
        <Link to="/criar" className="btn btn-primary">+ Nova Enquete</Link>
      </header>

      {enquetes.length === 0 ? (
        <div style={{textAlign: 'center', marginTop: '50px', color: '#666'}}>
          <h3>Nenhuma enquete encontrada.</h3>
          <p>O banco está vazio. Crie a primeira acima!</p>
        </div>
      ) : (
        <div className="poll-list">
          {enquetes.map(enquete => (
            <div key={enquete.id} className="poll-card">
              <div>
                <h3>{enquete.titulo}</h3>
                <small style={{display: 'block', color: '#666', marginTop: '5px'}}>
                    Início: {formatarData(enquete.data_inicio)}
                </small>
                <small style={{display: 'block', color: '#666'}}>
                    Fim: {formatarData(enquete.data_final)}
                </small>
              </div>
              
              <div style={{textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px'}}>
                <span className={`status ${getStatusClass(enquete.status)}`}>
                  {enquete.status}
                </span>
                <Link to={`/votar/${enquete.id}`} className="btn btn-primary" style={{fontSize: '0.8rem', padding: '5px 15px'}}>
                  Acessar
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}