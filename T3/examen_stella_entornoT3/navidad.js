let ventanaSecundaria = null;

function diasQueFaltanParaNavidad() {
  let fechaHoy = new Date();
  let anioActual = fechaHoy.getFullYear();
  let mesActual = fechaHoy.getMonth() + 1;
  let diaActual = fechaHoy.getDate();

  let fechaNavidad = new Date();
  fechaNavidad.setFullYear(anioActual);
  fechaNavidad.setMonth(11);
  fechaNavidad.setDate(25);

  fechaHoy.setHours(0, 0, 0, 0);
  fechaNavidad.setHours(0, 0, 0, 0);

  let mensajeNavidad = "";

  if (fechaHoy > fechaNavidad) {
    mensajeNavidad = "Navidad ya ha pasado";
  } else {
    let msPorDia = 1000 * 60 * 60 * 24;
    let diferenciaMsEntreDias = fechaNavidad.getTime() - fechaHoy.getTime();
    let diasRestantes = Math.ceil(diferenciaMsEntreDias / msPorDia);
    mensajeNavidad =
      "Quedan " +
      diasRestantes +
      " días hasta el día de Navidad " +
      fechaNavidad.toLocaleDateString();                                                                
  }

  let mensajeCompleto =
    "Fecha actual: Año " +
    anioActual +
    ", Mes " +
    mesActual +
    ", Día " +
    diaActual +
    "\n" +
    "O " +
    fechaHoy.toLocaleDateString() +
    " si te gusta más" +
    mensajeNavidad;
  let destinoCuenta = document.getElementById("cuenta-navidad");
  if (destinoCuenta) {
    destinoCuenta.textContent = mensajeCompleto;
  }
}

function guardarInfo() {
  let form = document.formUsuario;
  let nombre = form.nombre.value;
  let destino = form.destino.value;
  let presupuesto = parseFloat(form.presupuesto.value);

  let nombreMayusculas = nombre.toUpperCase();
  let nombreMinusculas = nombre.toLowerCase();
  let numeroCaracteres = nombre.length;
  let presupuestoToFixed = presupuesto.toFixed(2);

  let documentoContenido = parent.Contenido.document;
  documentoContenido.open();
  documentoContenido.write("<h2>Datos del usuario:</h2>");
  documentoContenido.write(
    "<p>Nombre en mayúsculas: " + nombreMayusculas + "</p>",
  );
  documentoContenido.write(
    "<p>Nombre en minúsculas: " + nombreMinusculas + "</p>",
  );

  documentoContenido.write(
    "<p>Cantidad de caracteres del nombre: " + numeroCaracteres + "</p>",
  );
  documentoContenido.write("<p>Destino elegido: " + destino + "</p>");
  documentoContenido.write("<p>Presupuesto: " + presupuestoToFixed + " €</p>");
  documentoContenido.close();
}

function gastosNavidad() {
  let precio = parseFloat(document.formUsuario.precioRegalos.value);
  let presupuesto = parseFloat(document.formUsuario.presupuesto.value);

  if (isNaN(precio)) {
    alert("Introduce un importe válido");
    return;
  }

  let dto = precio * 0.15;
  let precioFinal = precio - dto;
  let precioRedondeado = precioFinal.toFixed(2);
  let numeroSuerte = Math.floor(Math.random() * 101);

  let mensajePresupuesto = "";
  if (!isNaN(presupuesto) && presupuesto > 0) {
    let porcentaje = (precioFinal / presupuesto) * 100;
    let restante = presupuesto - precioFinal;
    mensajePresupuesto =
      "<p>Porcentaje sobre el presupuesto: " +
      porcentaje.toFixed(2) +
      "%</p>" +
      "<p>Presupuesto restante: " +
      restante.toFixed(2) +
      "€</p>";
  } else {
    mensajePresupuesto = "<p>No se ha indicado un presupuesto válido</p>";
  }

  let verResumen = window.open(
    "resumen.html",
    "Resumen",
    "width=500,height=500",
  );
  verResumen.document.open();
  verResumen.document.write("<h2>Resumen gastos:</h2>");
  verResumen.document.write(
    "<p>Importe inicial: " + precio.toFixed(2) + " €</p>",
  );
  verResumen.document.write("<p>Descuento (15%): " + dto.toFixed(2) + " €</p>");
  verResumen.document.write(
    "<p>Precio final redondeado: " + precioRedondeado + " €</p>",
  );
  verResumen.document.write("<p>Número de la suerte: " + numeroSuerte + "</p>");
  verResumen.document.write(mensajePresupuesto);
  verResumen.document.close();
}

function mostrarInfo() {
  let infoNavegador = navigator.userAgent + " | Idioma: " + navigator.language;
  let infoPantalla =
    screen.width +
    " x " +
    screen.height +
    " px (Disponible: " +
    screen.availWidth +
    " x " +
    screen.availHeight +
    " px)";
  let infoUrl = window.location.href;

  let docContenido = parent.Contenido.document;
  docContenido.open();
  docContenido.write("<h2>Información del dispositivo</h2>");
  docContenido.write(
    "<p id='resultado-navigator'>Navegador (Navigator): " +
      infoNavegador +
      "</p>",
  );
  docContenido.write(
    "<p id='resultado-screen'>Pantalla (Screen): " + infoPantalla + "</p>",
  );
  docContenido.write( 
    "<p id='resultado-location'>URL actual (Location): " + infoUrl + "</p>",
  );
  docContenido.close();
}

function abrirVentanaNavidad() {
  let nombre = document.formUsuario.nombre.value;

  ventanaSecundaria = window.open(
    "",
    "ventanaSecundaria",
    "width=400,height=300",
  );
  ventanaSecundaria.document.open();
  ventanaSecundaria.document.write(
    "<h2>Feliz súper navidad " + nombre + ";)</h2>",
  );
  ventanaSecundaria.document.write(
    "<button type='button' onclick='window.close()'>Cerrar ventana</button> ",
  );
  ventanaSecundaria.document.close();
}

function cerrarVentana() {
  if (ventanaSecundaria && !ventanaSecundaria.closed) {
    ventanaSecundaria.close();
  }
}

function guardarStorage() {

  window.localStorage.setItem("nombre", document.formUsuario.nombre.value);
  window.localStorage.setItem("destino", document.formUsuario.destino.value);
  window.localStorage.setItem("presupuesto", document.formUsuario.presupuesto.value);
  alert("Guardado");
}

function cargarDatosGuardados() {
  let nombre = window.localStorage.getItem("nombre");
  let destino = window.localStorage.getItem("destino");
  let presupuesto = window.localStorage.getItem("presupuesto");

  if (nombre != null || nombre == "") {
    document.formUsuario.nombre.value = nombre;
  }
  if (destino != null || destino == "") {
    document.formUsuario.destino.value = destino;
  }
  if (presupuesto != null || presupuesto === "") {
    document.formUsuario.presupuesto.value = presupuesto;
  }
}

function saludoBienvenida() {
  let nombre = document.formUsuario.nombre.value;

  alert("Hellow " + nombre);
}

function pedirDestino() {
  let nuevoDestino = prompt("Introduce un destino para Navidad:");
  if (nuevoDestino != null && nuevoDestino != "") {
    document.formUsuario.destino.value = nuevoDestino;
  }
}

function irAtras() {
  history.back();
}

function irAdelante() {
  history.forward();
}
