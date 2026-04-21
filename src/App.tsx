import { useState } from 'react';
import './App.css';

function App() {
  const [cuenta, setCuenta] = useState(0);

  return (
    <div className="app">
      <header className="cabecera">
        <p className="marca" data-testid="marca">
          Demo Playwright
        </p>
      </header>

      <main className="principal">
        <section aria-labelledby="titulo-inicio" data-testid="seccion-inicio">
          <h1 id="titulo-inicio">Playwright test roger</h1>
          <div className="contador-bloque">
            <button
              type="button"
              className="btn-primario"
              data-testid="btn-incrementar"
              onClick={() => setCuenta((c) => c + 1)}
            >
              Sumar 1
            </button>
            <p className="cuenta" data-testid="texto-cuenta">
              Clicks: {cuenta}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
