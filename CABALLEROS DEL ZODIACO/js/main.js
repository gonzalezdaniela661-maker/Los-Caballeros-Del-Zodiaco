const contenedor = document.getElementById("personajes")
const buscador = document.getElementById("buscador")
const formulario = document.getElementById("formBusqueda")
const etiquetaFiltro = document.getElementById("etiquetaFiltro")

// Categoria que llega por la URL (ej: personajes.html?categoria=oro)
const parametros = new URLSearchParams(window.location.search)
const categoriaBuscada = (parametros.get("categoria") || "").toLowerCase()

const nombresCategorias = {
  oro: "Caballeros de Oro",
  plata: "Caballeros de Plata",
  bronce: "Caballeros de Bronce",
  otros: "Otros"
}

// Devuelve true si el personaje pertenece a la categoria pedida
function esDeCategoria(personaje, categoria) {
  if (categoria === "") return true

  const cat = personaje.categoria.toLowerCase()

  if (categoria === "otros") {
    return cat !== "oro" && cat !== "plata" && cat !== "bronce"
  }
  return cat === categoria
}

// Pasa a minusculas y quita los acentos (ej: "Aldebarán" -> "aldebaran")
function quitarAcentos(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
}

// Funcion mostrar personajes

function cargarPersonaje(nombreBuscado = "") {
  obtenerPersonajes()

    .then((datos) => {

     const buscado = quitarAcentos(nombreBuscado.trim())

     // funcion de filtro: el nombre tiene que EMPEZAR con lo escrito (y respetar la categoria)
     let personajes = datos.results.filter(function (personaje) {
            return quitarAcentos(personaje.nombre).startsWith(buscado) &&
                esDeCategoria(personaje, categoriaBuscada)
     })

     // si se busco algo, los resultados se ordenan alfabeticamente
     if (buscado !== "") {
        personajes = personajes.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"))
     }

     if(personajes.length == 0){
        contenedor.innerHTML = `<p> No se encontraron personajes. </p>`
        return
     }

    // se arma todo el HTML y se asigna una sola vez
    contenedor.innerHTML = personajes.map(function (personaje, indice) {

        // el JSON guarda "../img/archivo.jpg"; desde esta pagina es "img/archivo.jpg"
        const imagen = personaje.imagen.replace("../", "")

        return `
            <a href="detalle.html?id=${personaje.id}" class="personaje" style="animation-delay:${indice * 0.04}s">
                <img src="${imagen}" alt="${personaje.nombre}" loading="lazy">
                <h2>${personaje.nombre}</h2>
            </a>
        `}).join("")
    })
}

if (nombresCategorias[categoriaBuscada]) {
  etiquetaFiltro.textContent = `Mostrando: ${nombresCategorias[categoriaBuscada]}`
}

cargarPersonaje()


//Escuchar submit

formulario.addEventListener("submit", function(evento){
    evento.preventDefault()

    const nombre = buscador.value

    cargarPersonaje(nombre)

})
