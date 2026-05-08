import React from 'react';

const PolizaTable = ({ data, onEdit, onDelete }) => {
    return (
        <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                <thead>
                    <tr style={{ background: '#34495e', color: 'white' }}>
                        <th style={{ padding: '8px' }}>ID</th>
                        <th style={{ padding: '8px' }}>Matrícula</th>
                        <th style={{ padding: '8px' }}>Vigencia</th>
                        <th style={{ padding: '8px' }}>E. Coche</th>
                        <th style={{ padding: '8px' }}>E. Tomador</th>
                        <th style={{ padding: '8px' }}>Motor (cc/cil)</th>
                        <th style={{ padding: '8px' }}>Peso</th>
                        <th style={{ padding: '8px' }}>Siniestro</th>
                        <th style={{ padding: '8px' }}>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map(p => (
                        <tr key={p.id_poliza} style={{ borderBottom: '1px solid #ddd' }}>
                            <td style={{ padding: '8px', fontWeight: 'bold' }}>{p.id_poliza}</td>
                            <td style={{ padding: '8px' }}>{p.matricula}</td>
                            <td style={{ padding: '8px' }}>{p.vigencia}m</td>
                            <td style={{ padding: '8px' }}>{p.edad_coche}a</td>
                            <td style={{ padding: '8px' }}>{p.edad_tomador}a</td>
                            <td style={{ padding: '8px' }}>{p.cilindrada}cc / {p.cilindros}v</td>
                            <td style={{ padding: '8px' }}>{p.peso}kg</td>
                            <td style={{ 
                                padding: '8px', 
                                fontWeight: 'bold', 
                                color: p.siniestro === 1 ? '#e74c3c' : '#27ae60' 
                            }}>
                                {p.siniestro === 1 ? 'SÍ' : 'NO'}
                            </td>
                            <td style={{ padding: '8px' }}>
                                <button onClick={() => onEdit(p)} style={{ cursor: 'pointer', marginRight: '5px' }}>✏️</button>
                                <button onClick={() => onDelete(p.id_poliza)} style={{ cursor: 'pointer' }}>🗑️</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default PolizaTable;