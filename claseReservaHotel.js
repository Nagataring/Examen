class ReservaHotel{
constructor(fechaEntrada,fechaSalida,cantidad,motivo,habitacion,mascota,observaciones){
this.id=Math.floor(1000+Math.random()*9000);
this.fechaEntrada=fechaEntrada;
this.fechaSalida=fechaSalida;
this.cantidad=cantidad;
this.motivo=motivo;
this.habitacion=habitacion;
this.mascota=mascota;
this.observaciones=observaciones;
}}