//1
function calcularPropina(total, porcentaje) {
  const propina = total * (porcentaje / 100);
  return total + propina;
}
const totalAPagar = calcularPropina(100, 15);
console.log(totalAPagar); 



//2
function validarcontraseña(contraseña) {
  const caracteres= contraseña.legth >=8;
  const numero=/\d/.test(contraseña);
  const Mayuscula=/[A-Z]/.test(contraseña);

  return caracteres && numero && Mayuscula;

}
console.log(validarcontraseña("abc123"));      
console.log(validarcontraseña("abcdefhi123")); 
console.log(validarcontraseña("Marlonn123")); 

//3

const inventario = [
  { nombre: "Camisa", precio: 20 },
  { nombre: "Zapatos", precio: 50 },
  { nombre: "Pantalones", precio: 30 },
  { nombre: "Gorra", precio: 15 }
];
function buscarProducto(nombre, inventario) {
  for (let i = 0; i < inventario.length; i++) {
    
    if (inventario[i].nombre.toLowerCase() === nombre.toLowerCase()) {
      return inventario[i];
    }
  }
  return null;
}

const resultado = buscarProducto("Zapatos", inventario);
console.log(resultado); 

const noExiste = buscarProducto("Chaqueta", inventario);
console.log(noexiste); 


4//
function calcularPromedio(notasString) {
 
  let listaNotas = notasString.split(",");
  let suma = 0;
  let contador = 0;

  for (let i = 0; i < listaNotas.length; i++) {
   
    let nota = parseFloat(listaNotas[i].trim());
    
    if (!isNaN(nota)) {
      suma += nota;
      contador++;
    }
  }
  if (contador === 0) return 0;

  let promedio = suma / contador;

   return promedio.toFixed(2);
}
const notasUsuario = "8.5, 9, 7.3, 10";
const notaresultado = calcularPromedio(notasUsuario);

console.log("El promedio es: " + resultado);

//5
const usuarios = [
  { nombre: "Ana", edad: 25 },
  { nombre: "Pedro", edad: 17 },
  { nombre: "Lucía", edad: 30 },
  { nombre: "Julian", edad: 15 }
];

function filtrarUsuarios(usuarios, edadMinima) {
  let admitidos = [];

  for (let i = 0; i < usuarios.length; i++) {
   
    if (usuarios[i].edad >= edadMinima) {
      admitidos.push(usuarios[i]);
    }
  }

  return admitidos;
}


const edadDelUsuario = 18;
const resultado = filtrarUsuarios(usuarios, edadDelUsuario);

console.log("Usuarios que cumplen con la edad mínima:");
console.log(resultado);

//6
function contarPalabras(texto) {
 
  let textoLimpio = texto.trim();

  
  if (textoLimpio === "") {
    return 0;
  }

  let palabras = textoLimpio.split(/\s+/);

  return palabras.length;
}

const parrafo = "  Hola, esto es un editor de texto  ";
const total = contarPalabras(parrafo);

console.log("Número de palabras: " + total); 

//7
function retirarDinero(saldo, monto) {

  if (monto <= saldo) {
   
    let nuevoSaldo = saldo - monto;
    
    console.log("Retiro exitoso de: $" + monto);
    console.log("Tu nuevo saldo es: $" + nuevoSaldo);
    
    return nuevoSaldo;
  } else {
    
    console.log("Fondos insuficientes");
    return "Error";
  }
}
let saldoActual = 500;
let montoARetirar = 200;

retirarDinero(saldoActual, montoARetirar);

//8
function convertirMoneda(montoCOP, monedaDestino) {
  
  const tasaUSD = 0.00025; 
  const tasaEUR = 0.00023; 
  
  let resultado = 0;

  const moneda = monedaDestino.toUpperCase();

  if (moneda === "USD") {
    resultado = montoCOP * tasaUSD;
    console.log(`$${montoCOP} COP equivalen a $${resultado.toFixed(2)} USD`);
  } 
  else if (moneda === "EUR") {
    resultado = montoCOP * tasaEUR;
    console.log(`$${montoCOP} COP equivalen a €${resultado.toFixed(2)} EUR`);
  } 
  else {
    console.log("Error: Moneda no soportada. Usa USD o EUR.");
    return null;
  }

  return resultado;
}

const montoUsuario = 100000; 
const monedaElegida = "USD";

convertirMoneda(montoUsuario, monedaElegida);



