import React, { useState, useEffect, useContext } from 'react';
import { ValidationContext } from '../context/ValidationContext';

const PolizaForm = ({ onSaved, editarData }) => {
    const regex = useContext(ValidationContext);
    const inicial = {
        id_poliza: '', vigencia: '', matricula: '', edad_coche: '', edad_tomador: '',
        cilindrada: '', cilindros: '', transmision: 'Manual', 
        comb_electrico: 'Combustión', peso: '', siniestro: 0
    };

    const [form, setForm] = useState(inicial);

    useEffect(() => {
        if (editarData) setForm(editarData);
        else setForm(inicial);
    }, [editarData]);

    const validar = () => {
        if (!regex.id_poliza.test(form.id_poliza)) return "ID inválido (IDXXXXX)";
        if (!regex.matricula.test(form.matricula)) return "Matrícula inválida (4 Núm + 3 Letras)";
        if (form.vigencia < 1 || form.vigencia > 21) return "Vigencia: 1-21 meses";
        if (form.edad_coche < 0 || form.edad_coche > 10) return "Coche: 0-10 años";
        if (form.edad_tomador < 18 || form.edad_tomador > 90) return "Tomador: 18-90 años";
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const err = validar();
        if (err) return alert(err);

        const res = await fetch('http://localhost:5000/polizas', {
            method: editarData ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form)
        });

        if (res.ok) {
            onSaved();
            setForm(inicial);
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h3 style={{marginTop: 0}}>{editarData ? 'Editar Póliza' : 'Nueva Póliza'}</h3>
            
            <input placeholder="ID Póliza" value={form.id_poliza} disabled={!!editarData} onChange={e => setForm({...form, id_poliza: e.target.value})} required />
            <input placeholder="Matrícula" value={form.matricula} disabled={!!editarData} onChange={e => setForm({...form, matricula: e.target.value.toUpperCase()})} required />
            
            <div style={{display:'flex', gap:'5px'}}>
                <input type="number" placeholder="Vigencia" value={form.vigencia} onChange={e => setForm({...form, vigencia: e.target.value})} style={{width:'50%'}} required />
                <input type="number" placeholder="Edad Coche" value={form.edad_coche} onChange={e => setForm({...form, edad_coche: e.target.value})} style={{width:'50%'}} required />
            </div>

            <input type="number" placeholder="Edad Tomador" value={form.edad_tomador} onChange={e => setForm({...form, edad_tomador: e.target.value})} required />
            <input type="number" placeholder="Cilindrada (cc)" value={form.cilindrada} onChange={e => setForm({...form, cilindrada: e.target.value})} required />
            <input type="number" placeholder="Cilindros" value={form.cilindros} onChange={e => setForm({...form, cilindros: e.target.value})} required />
            <input type="number" placeholder="Peso (kg)" value={form.peso} onChange={e => setForm({...form, peso: e.target.value})} required />

            <select value={form.transmision} onChange={e => setForm({...form, transmision: e.target.value})}>
                <option value="Manual">Manual</option>
                <option value="Automática">Automática</option>
            </select>

            <select value={form.comb_electrico} onChange={e => setForm({...form, comb_electrico: e.target.value})}>
                <option value="Combustión">Combustión</option>
                <option value="Eléctrico">Eléctrico</option>
            </select>

            <select value={form.siniestro} onChange={e => setForm({...form, siniestro: parseInt(e.target.value)})}>
                <option value={0}>Sin Siniestro (No)</option>
                <option value={1}>Con Siniestro (Sí)</option>
            </select>

            <button type="submit" style={{ background: '#27ae60', color: 'white', padding: '10px', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>
                {editarData ? 'ACTUALIZAR DATOS' : 'CREAR PÓLIZA'}
            </button>
            {editarData && <button type="button" onClick={onSaved} style={{background:'#95a5a6', border:'none', color:'white', padding:'5px'}}>Cancelar</button>}
        </form>
    );
};

export default PolizaForm;