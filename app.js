let productos = JSON.parse(localStorage.getItem("productos")) || [];
let editando = null;

function guardarProducto(){

let imagen = document.getElementById("imagen").value;
let titulo = document.getElementById("titulo").value;
let descripcion = document.getElementById("descripcion").value;
let precio = document.getElementById("precio").value;

let producto = {imagen,titulo,descripcion,precio};

if(editando !== null){
productos[editando] = producto;
editando = null;
}else{
productos.push(producto);
}

localStorage.setItem("productos", JSON.stringify(productos));
limpiar();
mostrar();
}

function mostrar(){

let lista = document.getElementById("lista");
lista.innerHTML = "";

productos.forEach((p,index)=>{

lista.innerHTML += `
<div class="producto">
<img src="${p.imagen}">
<div class="info">
<h3>${p.titulo}</h3>
<p>${p.descripcion}</p>
<strong>$${p.precio}</strong>
<div class="acciones">
<button onclick="editar(${index})">Editar</button>
<button onclick="eliminarProducto(${index})">Eliminar</button>
</div>
</div>
</div>
`;

});
}

function editar(index){
let p = productos[index];

document.getElementById("imagen").value = p.imagen;
document.getElementById("titulo").value = p.titulo;
document.getElementById("descripcion").value = p.descripcion;
document.getElementById("precio").value = p.precio;

editando = index;
}

function eliminarProducto(index){
productos.splice(index,1);
localStorage.setItem("productos", JSON.stringify(productos));
mostrar();
}

function limpiar(){
document.getElementById("imagen").value="";
document.getElementById("titulo").value="";
document.getElementById("descripcion").value="";
document.getElementById("precio").value="";
}

mostrar();