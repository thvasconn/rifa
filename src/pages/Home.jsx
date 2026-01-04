import { useState, useEffect } from 'react';
import { rifaService } from '../services/rifaService';
import ModalCompra from '../components/ModalCompra';
import { Calendar, DollarSign, Hash, ShoppingCart, Trophy } from 'lucide-react';

const Home = () => {
  const [rifa, setRifa] = useState(null);
  const [compras, setCompras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [numeroSelecionado, setNumeroSelecionado] = useState(null);

  useEffect(() => {
    carregarRifa();
  }, []);

  const carregarRifa = async () => {
    setLoading(true);
    const result = await rifaService.buscarRifaAtiva();

    if (result.success && result.rifa) {
      setRifa(result.rifa);
      const comprasResult = await rifaService.buscarComprasRifa(result.rifa.id);
      if (comprasResult.success) {
        setCompras(comprasResult.compras);
      }
    }
    setLoading(false);
  };

  const handleNumeroClick = (numero) => {
    const numeroComprado = compras.some(c => c.numero === numero);
    if (!numeroComprado) {
      setNumeroSelecionado(numero);
      setModalOpen(true);
    }
  };

  const handleConfirmarCompra = async (dadosCliente) => {
    const result = await rifaService.comprarNumero({
      rifaId: rifa.id,
      numero: numeroSelecionado,
      ...dadosCliente
    });

    if (result.success) {
      alert('Número comprado com sucesso!');
      setModalOpen(false);
      carregarRifa();
    } else {
      alert('Erro ao comprar número: ' + result.error);
    }
  };

  const isNumeroComprado = (numero) => {
    return compras.some(c => c.numero === numero);
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '20px'
      }}>
        Carregando...
      </div>
    );
  }

  if (!rifa) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '20px',
        color: '#666'
      }}>
        Nenhuma rifa ativa no momento
      </div>
    );
  }

  if (rifa.sorteada) {
    return (
      <div style={{
        padding: '20px',
        maxWidth: '800px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '40px',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          marginTop: '50px'
        }}>
          <Trophy size={80} color="#FFD700" style={{ marginBottom: '20px' }} />
          <h1 style={{ color: '#333', marginBottom: '20px' }}>
            Rifa Sorteada!
          </h1>
          <h2 style={{ color: '#4CAF50', marginBottom: '10px' }}>
            {rifa.titulo}
          </h2>
          <div style={{
            backgroundColor: '#f0f0f0',
            padding: '20px',
            borderRadius: '10px',
            marginTop: '20px'
          }}>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>
              <strong>Número Sorteado:</strong> {rifa.numeroVencedor}
            </p>
            <p style={{ fontSize: '18px', marginBottom: '10px' }}>
              <strong>Vencedor:</strong> {rifa.vencedor.nome}
            </p>
            <p style={{ fontSize: '16px', color: '#666' }}>
              Data do Sorteio: {new Date(rifa.dataSorteio).toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const numerosVendidos = compras.length;
  const numerosDisponiveis = rifa.quantidadeNumeros - numerosVendidos;

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        marginBottom: '30px'
      }}>
        <h1 style={{ marginBottom: '20px', color: '#333', textAlign: 'center' }}>
          {rifa.titulo}
        </h1>

        {rifa.descricao && (
          <p style={{
            textAlign: 'center',
            color: '#666',
            marginBottom: '30px',
            fontSize: '16px'
          }}>
            {rifa.descricao}
          </p>
        )}

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            <Calendar size={24} color="#2196F3" />
            <div>
              <div style={{ fontSize: '12px', color: '#666' }}>Data de Criação</div>
              <div style={{ fontWeight: 'bold' }}>
                {new Date(rifa.dataCriacao).toLocaleDateString('pt-BR')}
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            <DollarSign size={24} color="#4CAF50" />
            <div>
              <div style={{ fontSize: '12px', color: '#666' }}>Preço por Número</div>
              <div style={{ fontWeight: 'bold', fontSize: '18px', color: '#4CAF50' }}>
                R$ {rifa.precoNumero.toFixed(2)}
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            <Hash size={24} color="#9C27B0" />
            <div>
              <div style={{ fontSize: '12px', color: '#666' }}>Total de Números</div>
              <div style={{ fontWeight: 'bold' }}>
                {rifa.quantidadeNumeros}
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '15px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px'
          }}>
            <ShoppingCart size={24} color="#FF9800" />
            <div>
              <div style={{ fontSize: '12px', color: '#666' }}>Vendidos / Disponíveis</div>
              <div style={{ fontWeight: 'bold' }}>
                {numerosVendidos} / {numerosDisponiveis}
              </div>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: '#e3f2fd',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '14px', color: '#1976d2', marginBottom: '5px' }}>
            Progresso de Vendas
          </div>
          <div style={{
            backgroundColor: '#fff',
            borderRadius: '10px',
            height: '30px',
            overflow: 'hidden',
            position: 'relative'
          }}>
            <div style={{
              backgroundColor: '#4CAF50',
              height: '100%',
              width: `${(numerosVendidos / rifa.quantidadeNumeros) * 100}%`,
              transition: 'width 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '14px'
            }}>
              {Math.round((numerosVendidos / rifa.quantidadeNumeros) * 100)}%
            </div>
          </div>
        </div>
      </div>

      <div style={{
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#333' }}>
          Escolha seu Número da Sorte
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
          gap: '10px'
        }}>
          {Array.from({ length: rifa.quantidadeNumeros }, (_, i) => i + 1).map((numero) => {
            const comprado = isNumeroComprado(numero);
            return (
              <button
                key={numero}
                onClick={() => handleNumeroClick(numero)}
                disabled={comprado}
                style={{
                  padding: '15px 10px',
                  border: comprado ? '2px solid #f44336' : '2px solid #4CAF50',
                  borderRadius: '8px',
                  backgroundColor: comprado ? '#ffcdd2' : '#e8f5e9',
                  color: comprado ? '#c62828' : '#2e7d32',
                  cursor: comprado ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  transition: 'all 0.2s',
                  opacity: comprado ? 0.6 : 1
                }}
                onMouseEnter={(e) => {
                  if (!comprado) {
                    e.target.style.transform = 'scale(1.05)';
                    e.target.style.backgroundColor = '#c8e6c9';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!comprado) {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.backgroundColor = '#e8f5e9';
                  }
                }}
              >
                {numero}
              </button>
            );
          })}
        </div>

        <div style={{
          marginTop: '30px',
          padding: '20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          display: 'flex',
          gap: '20px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: '#e8f5e9',
              border: '2px solid #4CAF50',
              borderRadius: '4px'
            }}></div>
            <span>Disponível</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '20px',
              height: '20px',
              backgroundColor: '#ffcdd2',
              border: '2px solid #f44336',
              borderRadius: '4px'
            }}></div>
            <span>Vendido</span>
          </div>
        </div>
      </div>

      <ModalCompra
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        numero={numeroSelecionado}
        onConfirm={handleConfirmarCompra}
      />
    </div>
  );
};

export default Home;
