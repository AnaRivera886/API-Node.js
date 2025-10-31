import express from 'express'; /**importa el framework express**/
const app = express(); //para usar express
const PORT = 3000;
import clientes from './routes/clientes.js';
import empleados from './routes/empleados.js'; //importa las rutas
import mascotas from './routes/mascotas.js';


app.use('/clientes', clientes); //usa las rutas
app.use('/empleados', empleados);
app.use('/mascotas', mascotas);

//servidor
app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`);
});