import express from 'express';
const routes = express.Router();

routes.get('/', (req, res) => {
    res.send({
        mesage: 'Trae todas las mascotas',
        status: 200,
        type:'getMascotas'
    });
});

routes.post('/', (req, res) => {
    res.send({
        mesage: 'Crea una nueva mascota',
        status: 200,
        type:'postMascotas'
    });
});

routes.delete('/', (req, res) => {
    res.send({
        mesage: 'Elimina una mascota',
        status: 200,
        type:'deleteMascotas'
    });
});

routes.patch('/', (req, res) => {
    res.send({
        mesage: 'Actualiza una mascota',
        status: 200,
        type:'patchMascotas'
    });
});  

routes.put('/', (req, res) => {
    res.send({
        mesage: 'Actualiza una mascota', 
        status: 200,
        type:'putMascotas'
    });
});
export default routes;