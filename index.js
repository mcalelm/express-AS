const express = require(`express`);
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>  Express </h1>
        <p> estoy creando mi primer servidor en Express</p>
        <hr>
        <h3> menu de Navegacion </h3>

        <ul>
            <li> <a href="/"> inicio</a> </li>
            <li> <a href="/acercade" > Acerca de</a> </li>
            <li> <a href="/contacto" > Contacto</a> </li>
          

        </ul>
        `);
});

app.get("/acercade", (req, res) => {
    res.send(`
        <h1> Acerca de</h1>
        <p> esta es una pagina con informacion sobre mi  y la pagina </p>
        <hr>
        
             <a href="/"> volver al inicio</a> 

        `);
});

app.get("/contacto", (req, res) => {
    res.send(`
        <h1> Contacto</h1>
        <p> estos son algunos de nuestros contactos </p>
        <hr>


        <ul>
            <li> <a href="/">  volver al inicio</a> </li>

   
        `);
});



app.listen(port, () => {
    console.log(`servidor corriendo en http://localhost:${port}`);
    console.log(` Acerca de: http://localhost:${port}/acercade`);
    console.log(`Contacto: http://localhost:${port}/contacto`);
});
