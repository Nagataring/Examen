
const usuario=JSON.parse(localStorage.getItem("usuarioSesion"));
if(!usuario){window.location.href="inicioSesion.html";}

document.getElementById("usuarioInfo").innerHTML=`<h3>Cédula: ${usuario.cedula}</h3><h3>Nombre: ${usuario.nombre}</h3>`;

function cargarReservas(){
const reservas=JSON.parse(localStorage.getItem("reservas"))||[];
const tabla=document.getElementById("tablaReservas");
tabla.innerHTML="";
reservas.forEach(r=>{
tabla.innerHTML+=`<tr><td>${r.id}</td><td>${r.fechaEntrada}</td><td>${r.fechaSalida}</td><td>${r.cantidad}</td><td>${r.motivo}</td><td>${r.habitacion}</td><td>${r.mascota}</td><td>${r.observaciones}</td></tr>`;
});
}
cargarReservas();

document.getElementById("formReserva").addEventListener("submit",function(e){
e.preventDefault();

const entrada=document.getElementById("entrada").value;
const salida=document.getElementById("salida").value;
const personas=document.getElementById("personas").value;
const motivo=document.getElementById("motivo").value;
const habitacion=document.getElementById("habitacion").value;
const observaciones=document.getElementById("observaciones").value;
const mascota=document.querySelector('input[name="mascota"]:checked');

if(!mascota){alert("Seleccione si lleva mascota");return;}
if(salida<=entrada){alert("La fecha de salida debe ser mayor");return;}

const nueva=new ReservaHotel(entrada,salida,personas,motivo,habitacion,mascota.value,observaciones);
const reservas=JSON.parse(localStorage.getItem("reservas"))||[];
reservas.push(nueva);
localStorage.setItem("reservas",JSON.stringify(reservas));

this.reset();
cargarReservas();
alert("Reserva registrada correctamente");
});
