import { useState, useEffect } from 'react';
import { rifaService } from '../services/rifaService';
import { Calendar, DollarSign, Hash, Trophy } from 'lucide-react';

const Admin = () => {
  const [formData, setFormData] = useState({
    titulo: '',
    quantidadeNumeros: '',
    precoNumero: '',
    descricao: ''
  });
  const [rifas, setRifas] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    carregarRifas();
  }, []);

  const carregarRifas = async () => {
    const result = await rifaService.buscarTodasRifas();
    if (result.success) {
      setRifas(result.rifas);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await rifaService.criarRifa({
      titulo: formData.titulo,
      quantidadeNumeros: parseInt(formData.quantidadeNumeros),
      precoNumero: parseFloat(formData.precoNumero),
      descricao: formData.descricao
    });

    if (result.success) {
      alert('Rifa criada com sucesso!');
      setFormData({
        titulo: '',
        quantidadeNumeros: '',
        precoNumero: '',
        descricao: ''
      });
      carregarRifas();
    } else {
      alert('Erro ao criar rifa: ' + result.error);
    }

    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const realizarSorteio = async (rifaId) => {
    const result = await rifaService.buscarComprasRifa(rifaId);

    if (!result.success) {
      alert('Erro ao buscar compras');
      return;
    }

    if (result.compras.length === 0) {
      alert('Nenhum número foi comprado ainda!');
      return;
    }

    const compraVencedora = result.compras[Math.floor(Math.random() * result.compras.length)];

    const sorteioResult = await rifaService.realizarSorteio(
      rifaId,
      compraVencedora.numero,
      {
        nome: compraVencedora.nome,
        email: compraVencedora.email,
        celular: compraVencedora.celular
      }
    );

    if (sorteioResult.success) {
      alert(`Sorteio realizado! Vencedor: ${compraVencedora.nome} - Número: ${compraVencedora.numero}`);
      carregarRifas();
    } else {
      alert('Erro ao realizar sorteio: ' + sorteioResult.error);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '30px', color: '#333' }}>Painel Administrativo</h1>

      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#555' }}>Criar Nova Rifa</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Título da Rifa
            </label>
            <input
              type="text"
              name="titulo"
              value={formData.titulo}
              onChange={handleChange}
              required
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '16px'
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Quantidade de Números
              </label>
              <input
                type="number"
                name="quantidadeNumeros"
                value={formData.quantidadeNumeros}
                onChange={handleChange}
                required
                min="1"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '16px'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                Preço por Número (R$)
              </label>
              <input
                type="number"
                name="precoNumero"
                value={formData.precoNumero}
                onChange={handleChange}
                required
                min="0.01"
                step="0.01"
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '5px',
                  fontSize: '16px'
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
              Descrição
            </label>
            <textarea
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              rows="4"
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '5px',
                fontSize: '16px',
                resize: 'vertical'
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              backgroundColor: '#4CAF50',
              color: 'white',
              padding: '12px 30px',
              border: 'none',
              borderRadius: '5px',
              fontSize: '16px',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1
            }}
          >
            {loading ? 'Criando...' : 'Criar Rifa'}
          </button>
        </form>
      </div>

      <div>
        <h2 style={{ marginBottom: '20px', color: '#555' }}>Rifas Cadastradas</h2>
        {rifas.map((rifa) => (
          <div
            key={rifa.id}
            style={{
              backgroundColor: 'white',
              padding: '20px',
              borderRadius: '10px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              marginBottom: '15px'
            }}
          >
            <h3 style={{ marginBottom: '10px' }}>{rifa.titulo}</h3>
            <p style={{ color: '#666', marginBottom: '15px' }}>{rifa.descricao}</p>

            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Calendar size={18} />
                <span>{new Date(rifa.dataCriacao).toLocaleDateString('pt-BR')}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <Hash size={18} />
                <span>{rifa.quantidadeNumeros} números</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                <DollarSign size={18} />
                <span>R$ {rifa.precoNumero.toFixed(2)}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <span style={{
                padding: '5px 15px',
                borderRadius: '20px',
                fontSize: '14px',
                backgroundColor: rifa.sorteada ? '#f44336' : rifa.ativa ? '#4CAF50' : '#999',
                color: 'white'
              }}>
                {rifa.sorteada ? 'Sorteada' : rifa.ativa ? 'Ativa' : 'Inativa'}
              </span>

              {rifa.ativa && !rifa.sorteada && (
                <button
                  onClick={() => realizarSorteio(rifa.id)}
                  style={{
                    backgroundColor: '#FF9800',
                    color: 'white',
                    padding: '8px 20px',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  <Trophy size={18} />
                  Realizar Sorteio
                </button>
              )}

              {rifa.sorteada && rifa.vencedor && (
                <div style={{ marginLeft: '10px', color: '#4CAF50', fontWeight: 'bold' }}>
                  Vencedor: {rifa.vencedor.nome} - Número {rifa.numeroVencedor}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
