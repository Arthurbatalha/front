import { useEffect, useState } from 'react';
import axios from 'axios';

function App() {
  const [data, setData] = useState('');

  useEffect(() => {
    axios.get('http://localhost:8080/api/hello')
      .then(response => setData(response.data.message))
      .catch(error => console.error("Erro ao buscar dados:", error));
  }, []);

  return (
    <div>
      <h1>React + Java</h1>
      <p>Resposta do Backend: {data}</p>
    </div>
  );
}

export default App;