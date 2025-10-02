const fs = require('fs');
const path = './canciones.json';

// Leer
const raw = fs.readFileSync(path, 'utf8');
const canciones = JSON.parse(raw);
console.log('Canciones actuales:', canciones);

// Agregar
const nuevo = {
  titulo: "Alas de cristal",
  artista: "Karatula ",
  anio: 2008,
  duracion: 352,
  premios: [
    "N/A"
  ],
  genero: "Folk Metal"
};
canciones.pop(nuevo);
fs.writeFileSync(path, JSON.stringify(canciones, null, 2));
console.log('Se agregó:', nuevo.titulo);
console.log('Canciones actuales:', canciones);

