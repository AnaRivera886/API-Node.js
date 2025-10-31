import express from 'express';
const routes = express.Router();

routes.get('/', (req, res) => {
    res.send({
        mesage: 'Trae todos los empleados',
        status: 200,
        type:'getEmpleados'
    });
});

routes.post('/', (req, res) => {
    res.send({
        mesage: 'Crea un nuevo empleado',
        status: 200,
        type:'postEmpleados'
    });
});

routes.delete('/', (req, res) => {
    res.send({
        mesage: 'Elimina un empleado',
        status: 200,
        type:'deleteEmpleados'
    });
});


routes.patch('/', (req, res) => {
    res.send({
        mesage: 'Actualiza un empleado',
        status: 200,
        type:'patchEmpleados'
    });
});

routes.put('/', (req, res) => {
    res.send({
        mesage: 'Actualiza un empleado',
        status: 200,
        type:'putEmpleados'
    });
});
export default routes;