import './App.css';
import { useState } from 'react';

// Parte 2 y Parte 3: Componente Pelicula con prop "titulo" y estado con useState para marcar favorita
function Pelicula({ titulo }) {
  const [esFavorita, setEsFavorita] = useState(false);

  return (
    <div
      style={{
        border: '1px solid #444',
        padding: '12px',
        margin: '8px 0',
        borderRadius: '8px',
        cursor: 'pointer',
        backgroundColor: esFavorita ? '#2b2b11' : '#1a1a1a',
        color: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        userSelect: 'none'
      }}
      // Al hacer clic en la película, invierte el estado de esFavorita
      onClick={() => setEsFavorita(!esFavorita)}
    >
      <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
        {/* Muestra el título y la estrella si esFavorita es true */}
        {titulo} {esFavorita ? '⭐' : ''}
      </h3>
      <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>
        {esFavorita ? 'Favorita' : 'Clic para marcar'}
      </span>
    </div>
  );
}

// Componente Principal
function App() {
  // Parte 4: Array de peliculas iniciales con al menos 4 títulos
  const [peliculas, setPeliculas] = useState([
    'Interestelar',
    'El Padrino',
    'Matrix',
    'Spider-Man: Across the Spider-Verse'
  ]);

  // Parte 5: Estado para el input controlado
  const [nuevaPelicula, setNuevaPelicula] = useState('');

  // Función para agregar nuevas películas a la lista
  const agregarPelicula = () => {
    if (nuevaPelicula.trim() !== '') {
      setPeliculas([...peliculas, nuevaPelicula]);
      setNuevaPelicula(''); // Limpia el input
    }
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px', maxWidth: '500px', margin: '0 auto', color: '#fff' }}>
      {/* Parte 1: Título h1 */}
      <h1>Mis Películas Favoritas</h1>

      {/* Parte 5: Input controlado y botón para añadir nuevas películas */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          type="text"
          value={nuevaPelicula}
          onChange={(e) => setNuevaPelicula(e.target.value)}
          placeholder="Escribe una película..."
          style={{
            flex: 1,
            padding: '10px',
            borderRadius: '6px',
            border: '1px solid #555',
            fontSize: '1rem'
          }}
        />
        <button
          onClick={agregarPelicula}
          style={{
            padding: '10px 16px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#007bff',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer'
          }}
        >
          Agregar
        </button>
      </div>

      {/* Parte 4: Renderizado de la lista usando map() */}
      <div style={{ marginTop: '10px' }}>
        {peliculas.map((pelicula, index) => (
          <Pelicula key={index} titulo={pelicula} />
        ))}
      </div>
    </div>
  );
}

export default App;