import React, { useState, useEffect } from 'react';
import { ValidationProvider } from './context/ValidationContext';
import PolizaTable from './components/PolizaTable';
import PolizaForm from './components/PolizaForm';
import Estadisticas from './components/Estadisticas';

function App() {
  const [polizas, setPolizas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [polizaAEditar, setPolizaAEditar] = useState(null);
  const [filtro, setFiltro] = useState({ campo: 'transmision', valor: '' });

  const cargarDatos = async () => {
    try {
      const response = await fetch('http://localhost:5000/polizas');
      const data = await response.json();
      setPolizas(Array.isArray(data) ? data : []);
      setLoading(false);
    } catch (e) { setLoading(false); }
  };

  useEffect(() => { cargarDatos(); }, []);

  // Lógica de filtrado para la tabla (incluye corrección de Siniestro)
  const polizasFiltradas = polizas.filter(p => {
    if (!filtro.valor) return true;
    if (filtro.campo === 'siniestro') {
      const target = filtro.valor.toUpperCase() === 'SÍ' ? 1 : 0;
      return Number(p.siniestro) === target;
    }
    const limpiar = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
    return limpiar(p[filtro.campo]).includes(limpiar(filtro.valor));
  });

  return (
    <ValidationProvider>
      <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f4f7f6', minHeight: '100vh' }}>
        <header style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h1 style={{color: '#2c3e50'}}>Gestión Interna de Pólizas</h1>
        </header>

        <Estadisticas filtro={filtro} setFiltro={setFiltro} />

        <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '20px' }}>
          <aside style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', height: 'fit-content' }}>
            <PolizaForm 
              onSaved={() => { cargarDatos(); setPolizaAEditar(null); }} 
              editarData={polizaAEditar} 
            />
          </aside>
          
          <main style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
            {loading ? <p>Cargando datos...</p> : 
              <PolizaTable 
                data={polizasFiltradas} 
                onEdit={setPolizaAEditar} 
                onDelete={async (id) => {
                  if(window.confirm(`¿Eliminar póliza ${id}?`)) {
                    await fetch(`http://localhost:5000/polizas/${id}`, {method:'DELETE'});
                    cargarDatos();
                  }
                }} 
              />
            }
          </main>
        </div>
      </div>
    </ValidationProvider>
  );
}

export default App;