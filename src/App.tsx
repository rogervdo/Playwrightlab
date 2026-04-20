import { useState, type FormEvent } from 'react'
import './App.css'

type Vista = 'inicio' | 'formulario'

function App() {
  const [vista, setVista] = useState<Vista>('inicio')
  const [cuenta, setCuenta] = useState(0)
  const [nombre, setNombre] = useState('')
  const [mensaje, setMensaje] = useState<string | null>(null)

  const enviarFormulario = (e: FormEvent) => {
    e.preventDefault()
    const limpio = nombre.trim()
    setMensaje(limpio ? `Hola, ${limpio}` : 'Escribe un nombre')
  }

  return (
    <div className="app">
      <header className="cabecera">
        <p className="marca" data-testid="marca">
          Demo Playwright
        </p>
        <nav className="nav" aria-label="Principal">
          <button
            type="button"
            className={vista === 'inicio' ? 'nav-btn activo' : 'nav-btn'}
            data-testid="nav-inicio"
            onClick={() => setVista('inicio')}
          >
            Inicio
          </button>
          <button
            type="button"
            className={vista === 'formulario' ? 'nav-btn activo' : 'nav-btn'}
            data-testid="nav-formulario"
            onClick={() => setVista('formulario')}
          >
            Formulario
          </button>
        </nav>
      </header>

      <main className="principal">
        {vista === 'inicio' && (
          <section aria-labelledby="titulo-inicio" data-testid="seccion-inicio">
            <h1 id="titulo-inicio">Aprende Playwright</h1>
            <p className="subtitulo">
              Mini app monolítica con Vite y React para pruebas E2E.
            </p>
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
        )}

        {vista === 'formulario' && (
          <section
            aria-labelledby="titulo-form"
            data-testid="seccion-formulario"
          >
            <h1 id="titulo-form">Saludo</h1>
            <form className="form" onSubmit={enviarFormulario} data-testid="form-saludo">
              <label htmlFor="campo-nombre">Nombre</label>
              <input
                id="campo-nombre"
                name="nombre"
                type="text"
                autoComplete="name"
                placeholder="Tu nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                data-testid="input-nombre"
              />
              <button type="submit" className="btn-primario" data-testid="btn-enviar">
                Enviar
              </button>
            </form>
            {mensaje !== null && (
              <p className="mensaje" role="status" data-testid="mensaje-saludo">
                {mensaje}
              </p>
            )}
          </section>
        )}
      </main>
    </div>
  )
}

export default App
