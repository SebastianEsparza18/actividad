const Tarjeta = ({id, nombre, edad, profesion, imagen }) => {
 
    return (
    <div style={{
      border: '1px solid #111111ff',
      borderRadius: '8px',
      padding: '16px',
      margin: '10px',
      width: '220px',
      boxShadow: '0 2px 8px rgba(20, 22, 114, 0.1)',
      textAlign: 'center'
    }}>
      {imagen && (
        <img
          src={imagen}
          alt={`${nombre}`}
          style={{ 
              width: '100%',
              borderRadius: '6px',
              marginBottom: '12px',
              alignContent: 'center',
              alignItems:'center'
             }}
        />
      )}
      <h1>{id}</h1>
      <h2>{nombre}</h2>
      <p>Edad: {edad}</p>
      <p>Profesión: {profesion}</p>
    </div>
  );
};

export default Tarjeta;
