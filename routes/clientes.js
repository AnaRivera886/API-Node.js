import express from 'express';
const routes = express.Router();

routes.get('/', (req, res) => {
    res.send({
        mesage: 'Trae todos los clientes',
        status: 200,
        type:'getClientes'
    });
});

routes.post('/', (req, res) => {
    res.send({
        mesage: 'Crea un nuevo cliente',
        status: 201,
        type:'postClientes'
    });
});

routes.delete('/', (req, res) => {
    res.send({
        mesage: 'Elimina un cliente',
        status: 200,
        type:'deleteClientes'
    });
});

routes.patch('/', (req, res) => {
    res.send({
        mesage: 'Actualiza un cliente',
        status: 200,
        type:'patchClientes'
    });
});

routes.put('/', (req, res) => {
    res.send({
        mesage: 'Actualiza un cliente',
        status: 200,
        type:'putClientes'
    });
});
export default routes;