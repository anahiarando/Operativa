import './App.css'
import { useEffect } from 'react'
import { main } from './graphs/main'
import GraphView from './graphs/GraphView';

function App() {
  
  useEffect(() => {
    main();
  },[]);

  return (
    <>
       <GraphView />
      <h1 style={{ textAlign: "center" }}>Visualización del Grafo</h1>  
    </>
  )
}

export default App
