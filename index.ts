//Práctica 1

//Ejercicio 1 -----------------------------------------------------------------------------------------------------

function sumaRecursiva(arr: number[]): number {
  // Tu código aquí
  if (arr.length === 0) {
    return 0;
  }else {
    let suma = 0;
    suma = arr.at(arr.length-1) as number;
    arr.pop();
    return suma + sumaRecursiva(arr);
  }
}
 
// Ejemplo de uso:
const numeros = [1, 2, 3, 4, 5];
const resultadoSuma = sumaRecursiva(numeros);
console.log(`La suma recursiva es: ${resultadoSuma}`); // Debería imprimir 15




/*
//Ejercicio 2 -----------------------------------------------------------------------------------------------------
interface Usuario {
  id: number;
  name: string;
  username: string;
  email: string;
}
 
function procesarUsuarios(usuarios: Usuario[]): string {
  // Tu código aquí

  return usuarios
    .filter(usuario => usuario.id <= 5)
    .map(usuario => `Nombre: ${usuario.name}, Username: ${usuario.username}`)
    .reduce((acc, aux) => acc ? `${acc}, ${aux}` : aux, "");
}
 
// Ejemplo de uso (puedes crear un array de usuarios de prueba):
const usuariosDePrueba = [
    { id: 1, name: 'Juan', username: 'juanito', email: 'juan@example.com' },
    { id: 2, name: 'Maria', username: 'mariita', email: 'maria@example.com' },
    { id: 6, name: 'Pedro', username: 'pedrito', email: 'pedro@example.com' }
];
 
const resultadoProcesado = procesarUsuarios(usuariosDePrueba);
console.log(`Resultado procesado: ${resultadoProcesado}`); // Debería imprimir "Nombre: Juan, Username: juanito, Nombre: Maria, Username: mariita"
*/



//Ejercicio 3 -----------------------------------------------------------------------------------------------------
/*
async function obtenerTitulosDePosts(): Promise<string[]> {
  // Tu código aquí
  const url = "https://jsonplaceholder.typicode.com/posts"
  try{
    const res = await fetch(url);

    if (!res.ok){
        throw new Error("ERROR");
    }
    const data = await res.json();

    const titulos = data.map((p: any) => p.title);

    return titulos;
  } catch (error) {
    console.error("ERROR.");
    throw error;
  }

}
 
// Ejemplo de uso:
obtenerTitulosDePosts()
  .then(titulos => {
    console.log(`Títulos de los posts: ${titulos}`);
  })
  .catch(error => {
    console.error(`Error al obtener los títulos: ${error}`);
  });
 
// Ejemplo con async/await (opcional, para practicar):
async function ejecutarObtenerTitulos() {
  try {
    const titulos = await obtenerTitulosDePosts();
    console.log(`Títulos de los posts (con async/await): ${titulos}`);
  } catch (error) {
    console.error(`Error al obtener los títulos (con async/await): ${error}`);
  }
}
 
ejecutarObtenerTitulos();
*/