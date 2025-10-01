import './App.css'
import Tarjeta from "./Tarjeta";

function App() {

  const personas = [
    {
      id: 1,
      nombre: 'Milo',
      edad: 32,
      profesion: 'Inge',
      imagen: 'src/1.png'
    },
    {
      id: 2,
      nombre: 'Chico Terry',
      edad: 30,
      profesion: 'Kine',
      imagen: 'src/2.png'
    },
    {
      id:3,
      nombre: 'Rafa',
      edad: 22,
      profesion: 'Ingles',
      imagen: 'src/3.png'
    }
  ];

  return (
    <>
    <h1>Tarjetas</h1>
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      justifyItems: 'center',
      alignItems:'center',
      padding: '10px',
      backgroundColor: '#790606ff'
    }}>
      {personas.map((persona,id) => (
        <Tarjeta
          key={id}
          nombre={persona.nombre}
          edad={persona.edad}
          profesion={persona.profesion}
          imagen={persona.imagen}
        />
      ))}
    </div>
    </>
  );
}

export default App;