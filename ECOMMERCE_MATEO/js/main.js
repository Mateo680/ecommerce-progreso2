const productosArray = [

    //abrigos
    {
        id: "BUZOS1",
        titulo: "BUZOS1",
        imagen: "../img/BUZOS1.webp",
        categoria: {
            nombre: "Buzos",
            id: "buzos"
        },
        precio: 300.000
    },
    {
        id: "BUZOS2",
        titulo: "BUZOS2",
        imagen: "../img/BUZOS2.webp",
        categoria: {
            nombre: "Buzos",
            id: "buzos"
        },
        precio: 300.000
    },
    {
        id: "BUZOS3",
        titulo: "BUZOS3",
        imagen: "../img/BUZOS3.png",
        categoria: {
            nombre: "Buzos",
            id: "buzos"
        },
        precio: 300.000
    },
    {
        id: "BUZOS4",
        titulo: "BUZOS4",
        imagen: "../img/BUZOS4.webp",
        categoria: {
            nombre: "Buzos",
            id: "buzos"
        },
        precio: 300.000
    },
    //CAMISAS
    {
        id: "CAMISA1",
        titulo: "CAMISA1",
        imagen: "../img/CAMISA1.webp",
        categoria: {
            nombre: "Camisas",
            id: "camisas"
        },
        precio: 300.000
    },
    {
        id: "CAMISA2",
        titulo: "CAMISA2",
        imagen: "../img/CAMISA2.webp",
        categoria: {
            nombre: "Camisas",
            id: "camisas"
        },
        precio: 300.000
    },
    {
        id: "CAMISA3",
        titulo: "CAMISA3",
        imagen: "../img/CAMISA3.webp",
        categoria: {
            nombre: "Camisas",
            id: "camisas"
        },
        precio: 300.000
    },
    {
        id: "CAMISA4",
        titulo: "CAMISA4",
        imagen: "../img/CAMISAINFERNO_8.webp",
        categoria: {
            nombre: "Camisas",
            id: "camisas"
        },
        precio: 300.000
    },
    //PANTALONES
    {
        id: "PANTALON1",
        titulo: "PANTALON1",
        imagen: "../img/PANTALON.jpeg",
        categoria: {
            nombre: "Pantalones",
            id: "pantalon"
        },
        precio: 300.000
    },
    {
        id: "PANTALON2",
        titulo: "PANTALON2",
        imagen: "../img/PANTALON2.webp",
        categoria: {
            nombre: "Pantalones",
            id: "pantalon"
        },
        precio: 300.000
    },
    {
        id: "PANTALON3",
        titulo: "PANTALON3",
        imagen: "../img/PANTALON3.webp",
        categoria: {
            nombre: "Pantalones",
            id: "pantalon"
        },
        precio: 300.000
    },
    {
        id: "PANTALON4",
        titulo: "PANTALON4",
        imagen: "../img/PANTALON4.webp",
        categoria: {
            nombre: "Pantalones",
            id: "pantalon"
        },
        precio: 300000
    },
]
const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".botones-categorias");

function cargarProductos() {
    productosArray.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto")
        div.innerHTML = `
            <img class="productos-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="productos-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio}</p>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
            </div>
        `
        contenedorProductos.append(div);
    })
}
cargarProductos();

botonesCategorias.forEach(boton=>{
    boton.addEventListener("click",()=> {

    })
})