import React, { useState, useEffect } from 'react';

const Estadisticas = ({ filtro, setFiltro }) => {
    const [stats, setStats] = useState({ 
        total: 0, 
        porcentajeSiniestro: 0, 
        avgCoche: 0, 
        avgTomador: 0 
    });

    useEffect(() => {
        const url = `http://localhost:5000/stats?filtro=${filtro.campo}&valor=${encodeURIComponent(filtro.valor)}`;
        fetch(url)
            .then(res => res.json())
            .then(setStats)
            .catch(err => console.error("Error cargando estadísticas:", err));
    }, [filtro]);

    return (
        <div style={{ 
            background: '#fff', 
            padding: '20px', 
            borderRadius: '8px', 
            marginBottom: '20px', 
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            borderLeft: '5px solid #2c3e50'
        }}>
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '15px', flexWrap: 'wrap' }}>
                <strong style={{ color: '#2c3e50' }}>📊 Filtrar estadísticas por:</strong>
                
                {/* Selector de Campo */}
                <select 
                    value={filtro.campo} 
                    onChange={e => setFiltro({ campo: e.target.value, valor: '' })}
                    style={{ padding: '8px', borderRadius: '4px', border: '1px solid #dcdde1' }}
                >
                    <option value="transmision">Transmisión</option>
                    <option value="comb_electrico">Tipo de Motor</option>
                    <option value="siniestro">Estado de Siniestro</option>
                </select>

                {/* Selector de Valor Dinámico */}
                <select 
                    value={filtro.valor} 
                    onChange={e => setFiltro({ ...filtro, valor: e.target.value })}
                    style={{ padding: '8px', borderRadius: '4px', border: '1px solid #dcdde1', background: '#f8f9fa' }}
                >
                    <option value="">-- Mostrar Todo --</option>
                    {filtro.campo === 'transmision' && (
                        <>
                            <option value="Manual">Manual</option>
                            <option value="Automática">Automática</option>
                        </>
                    )}
                    {filtro.campo === 'comb_electrico' && (
                        <>
                            <option value="Combustión">Combustión</option>
                            <option value="Eléctrico">Eléctrico</option>
                        </>
                    )}
                    {filtro.campo === 'siniestro' && (
                        <>
                            <option value="SÍ">Con Siniestro (SÍ)</option>
                            <option value="NO">Sin Siniestro (NO)</option>
                        </>
                    )}
                </select>
            </div>

            {/* Panel de resultados */}
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
                gap: '20px',
                textAlign: 'center' 
            }}>
                <div style={cardStyle}>
                    <span style={labelStyle}>Total Pólizas</span>
                    <strong style={valueStyle}>{stats.total}</strong>
                </div>
                <div style={cardStyle}>
                    <span style={labelStyle}>Siniestralidad</span>
                    <strong style={{ ...valueStyle, color: '#e74c3c' }}>{stats.porcentajeSiniestro}%</strong>
                </div>
                <div style={cardStyle}>
                    <span style={labelStyle}>Edad Media Coche</span>
                    <strong style={valueStyle}>{stats.avgCoche} años</strong>
                </div>
                <div style={cardStyle}>
                    <span style={labelStyle}>Edad Media Tomador</span>
                    <strong style={valueStyle}>{stats.avgTomador} años</strong>
                </div>
            </div>
        </div>
    );
};

// Estilos rápidos para las tarjetas de stats
const cardStyle = {
    display: 'flex',
    flexDirection: 'column',
    padding: '10px',
    background: '#f1f2f6',
    borderRadius: '6px'
};

const labelStyle = {
    fontSize: '12px',
    color: '#7f8c8d',
    textTransform: 'uppercase',
    marginBottom: '5px'
};

const valueStyle = {
    fontSize: '18px',
    color: '#2c3e50'
};

export default Estadisticas;