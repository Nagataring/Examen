
if(!localStorage.getItem("usuarios")){
const usuarios=[
new UsuarioHotel("118600998","Pamela Sanchez","pamela@gmail.com","123"),
new UsuarioHotel("120099832","Maria Antonieta ","maria@gmail.com","123"),
new UsuarioHotel("637283933","Aaron Esteban","aaron@gmail.com","123")
];
localStorage.setItem("usuarios",JSON.stringify(usuarios));
}
document.getElementById("formLogin").addEventListener("submit",function(e){
e.preventDefault();
const correoIngresado=document.getElementById("correo").value.trim();
const passwordIngresado=document.getElementById("password").value.trim();
const usuarios=JSON.parse(localStorage.getItem("usuarios"))||[];
const usuario=usuarios.find(u=>u.correo===correoIngresado && u.password===passwordIngresado);
if(!usuario){
document.getElementById("mensaje").textContent="Correo o contraseña incorrectos";
return;
}
localStorage.setItem("usuarioSesion",JSON.stringify(usuario));
window.location.href="formularioHotel.html";
});
