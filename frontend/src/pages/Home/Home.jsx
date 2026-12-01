import { useEffect, useState } from 'react';
import { RefreshCw, TrendingUp } from 'lucide-react';
import { getUsdBrlQuote } from '../../services/currencyService';

function Home() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadQuote = async () => {
    setLoading(true);
    setError('');

    try {
      setQuote(await getUsdBrlQuote());
    } catch {
      setError('Não foi possível carregar a cotação.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuote();
  }, []);

  return (
    <div className="page-container">
      <h1>Bem-vindo ao Sistema</h1>
      <section className="quote-card" aria-label="Cotação do dólar">
        <div className="quote-heading">
          <div>
            <span className="quote-label">Cotação externa</span>
            <h2>Dólar americano</h2>
          </div>
          <TrendingUp size={28} />
        </div>

        {loading && <p>Carregando cotação...</p>}
        {error && <p className="quote-error">{error}</p>}
        {quote && !loading && (
          <div className="quote-values">
            <div>
              <span>Compra</span>
              <strong>R$ {quote.compra.toFixed(2)}</strong>
            </div>
            <div>
              <span>Venda</span>
              <strong>R$ {quote.venda.toFixed(2)}</strong>
            </div>
          </div>
        )}

        <button type="button" className="quote-refresh" onClick={loadQuote} disabled={loading}>
          <RefreshCw size={16} />
          Atualizar
        </button>
      </section>
    </div>
  );
}

export default Home;