import './App.css';
import { SzoProvider } from './contexts/SzoContext';
import TemaSelect from './components/TemaSelect';
import TablazatSzavak from './components/TablazatSzavak';
import EgySzo from './components/EgySzo';

function App() {
  return (
    <div className="container mt-4">
      <h1 className = "mb-3">Szavak</h1>
      <SzoProvider>
        <TemaSelect/>
        <TablazatSzavak/>
        <EgySzo/>
      </SzoProvider>
    </div>
  );
}

export default App;
