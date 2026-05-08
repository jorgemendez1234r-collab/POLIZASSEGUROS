const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const DATA_FILE = './seguros.json';

const leer = () => JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
const escribir = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
const limpiar = (t) => String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

// Endpoints REST
app.get('/polizas', (req, res) => res.json(leer()));

app.get('/polizas/:id', (req, res) => {
    const poliza = leer().find(p => p.id_poliza === req.params.id);
    poliza ? res.json(poliza) : res.status(404).send("No encontrada");
});

app.post('/polizas', (req, res) => {
    const data = leer();
    data.push(req.body);
    escribir(data);
    res.status(201).json(req.body);
});

app.put('/polizas', (req, res) => {
    let data = leer();
    const index = data.findIndex(p => p.id_poliza === req.body.id_poliza);
    if (index !== -1) {
        data[index] = req.body;
        escribir(data);
        res.json(req.body);
    } else {
        res.status(404).send("ID no encontrado");
    }
});

app.delete('/polizas/:id', (req, res) => {
    const data = leer().filter(p => p.id_poliza !== req.params.id);
    escribir(data);
    res.status(204).send();
});

// Estadísticas con filtro de Siniestro arreglado
app.get('/stats', (req, res) => {
    const { filtro, valor } = req.query;
    let data = leer();

    if (filtro && valor && valor !== "") {
        if (filtro === 'siniestro') {
            const valorBusqueda = valor.toUpperCase() === 'SÍ' ? 1 : 0;
            data = data.filter(p => Number(p.siniestro) === valorBusqueda);
        } else {
            const v = limpiar(valor);
            data = data.filter(p => limpiar(p[filtro]).includes(v));
        }
    }

    const total = data.length;
    const div = total || 1;
    const siniestros = data.filter(p => Number(p.siniestro) === 1).length;
    const avgCoche = data.reduce((acc, p) => acc + (Number(p.edad_coche) || 0), 0) / div;
    const avgTomador = data.reduce((acc, p) => acc + (Number(p.edad_tomador) || 0), 0) / div;

    res.json({
        total,
        porcentajeSiniestro: ((siniestros / div) * 100).toFixed(2),
        avgCoche: avgCoche.toFixed(2),
        avgTomador: avgTomador.toFixed(2)
    });
});

app.listen(5000, () => console.log("Inicio completo en puerto 5000"));