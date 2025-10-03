const express = require('express');

const {idiomas} = require('../datos/cursos.js').infoCursos;

// Routers
const routerIdiomas = express.Router();

// Middleware
routerIdiomas.use(express.json());

// API cursos de idiomas
routerIdiomas.get('/', (req, res) => {
    res.json(idiomas);
});

routerIdiomas.get('/:lenguaje', (req, res) => {
    const lenguaje = req.params.lenguaje;
    const resultados = idiomas.filter(curso => curso.lenguaje === lenguaje);

    if(resultados.length === 0){
        return res.status(404).send(`No se encontraron cursos de ${lenguaje}.`);
    }

    if (req.query.ordenar === 'vistas'){
        return res.send(resultados.sort((a, b) => b.vistas - a.vistas));
    }

    res.json(resultados);

});

routerIdiomas.get('/:lenguaje/:nivel', (req, res) => {
    const lenguaje = req.params.lenguaje;
    const nivel = req.params.nivel;

    const resultados = idiomas.filter(curso => curso.lenguaje === lenguaje && curso.nivel === nivel);

    if(resultados.length === 0){
        return res.status(204).send(`No se encontraron cursos de ${lenguaje} de nivel ${nivel}.`);
    }

    res.json(resultados);
});

routerIdiomas.post('/', (req, res) => {
    let cursoNuevo = req.body;
    idiomas.push(cursoNuevo);
    res.json(idiomas);
});

routerIdiomas.put('/:id', (req, res) => {
    const cursoActualizado = req.body;
    const id = req.params.id;

    const indice = idiomas.findIndex(curso => curso.id == id);

    if (indice >= 0){
        idiomas[indice] = cursoActualizado;
    } else {
        return res.status(404).send(`El curso con id ${id} no fue encontrado.`);
    }

    res.json(idiomas);
});

routerIdiomas.patch('/:id', (req, res) => {
    const infoActualizada = req.body;
    const id = req.params.id;

    const indice = idiomas.findIndex(curso => curso.id == id);

    if (indice >= 0){
        const cursoAModificar = idiomas[indice];
        Object.assign(cursoAModificar, infoActualizada);
    }

    res.json(idiomas);
});

routerIdiomas.delete('/:id', (req, res) => {
    const id = req.params.id;
    const indice = idiomas.findIndex(curso => curso.id == id);

    if (indice >= 0){
        idiomas.splice(indice, 1);
    }

    res.json(idiomas);
});






module.exports = routerIdiomas;