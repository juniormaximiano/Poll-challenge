// ARQUIVO: web/src/pages/CreatePoll.jsx
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function CreatePoll() {
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState('');
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');
  const [opcoes, setOpcoes] = useState(['', '', '']);

  const handleOptionChange = (index, value) => {
    const novas = [...opcoes];
    novas[index] = value;
    setOpcoes(novas);
  };

  const addOption = () => setOpcoes([...opcoes, '']);

  const removeOption = (index) => {
    if (opcoes.length <= 3) return alert("O teste exige no mínimo 3 opções!");
    setOpcoes(opcoes.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!titulo || !dataInicio || !dataFim) return alert("Preencha todos os campos!");
    
    const opcoesValidas = opcoes.filter(opt => opt.trim() !== '');
    if (opcoesValidas.length < 3) return alert("Mínimo 3 opções válidas!");

    try {
      await axios.post('http://localhost:3000/api/enquetes', {
        titulo,
        dataInicio, 
        dataFinal: dataFim,
        opcoes: opcoesValidas
      });
      alert("Enquete criada!");
      navigate('/');
    } catch (error) {
      alert("Erro ao criar. Verifique os dados.");
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Nova Enquete</h1>
        <button onClick={() => navigate('/')} className="btn btn-secondary">Voltar</button>
      </header>

      <div className="form-box">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="input-label">Título da Enquete:</label>
            <input 
              className="input-control"
              type="text" 
              value={titulo}
              onChange={e => setTitulo(e.target.value)}
              placeholder="Ex: Qual a melhor linguagem?"
            />
          </div>

          <div className="form-group row-flex">
            <div style={{flex: 1}}>
              <label className="input-label">Início:</label>
              <input 
                className="input-control"
                type="datetime-local" 
                value={dataInicio}
                onChange={e => setDataInicio(e.target.value)}
              />
            </div>
            <div style={{flex: 1}}>
              <label className="input-label">Fim:</label>
              <input 
                className="input-control"
                type="datetime-local" 
                value={dataFim}
                onChange={e => setDataFim(e.target.value)}
              />
            </div>
          </div>

          <hr style={{margin: '20px 0', border: 'none', borderTop: '1px solid #eee'}} />

          <div className="form-group">
            <label className="input-label">Opções de Resposta (Min. 3)</label>
            {opcoes.map((opcao, index) => (
              <div key={index} className="option-item">
                <input 
                  className="input-control"
                  type="text" 
                  value={opcao}
                  onChange={e => handleOptionChange(index, e.target.value)}
                  placeholder={`Opção ${index + 1}`}
                />
                {opcoes.length > 3 && (
                  <button type="button" onClick={() => removeOption(index)} className="btn-danger">
                    X
                  </button>
                )}
              </div>
            ))}
            <button type="button" onClick={addOption} className="btn-add-option">
              + Adicionar outra opção
            </button>
          </div>

          <button type="submit" className="btn btn-primary btn-block">
            Criar Enquete
          </button>
        </form>
      </div>
    </div>
  );
}