let sectionSeleccionarAtaque = document.getElementById("seleccionar-ataque");
let sectionReinicio = document.getElementById("reiniciar");
let botonMascotaJugador = document.getElementById("boton-mascota");
let botonFuego = document.getElementById("boton-fuego");
let botonAgua = document.getElementById("boton-agua");
let botonTierra = document.getElementById("boton-tierra");
let botonReiniciar = document.getElementById("boton-reiniciar");

let sectionSeleccionarMascota = document.getElementById("seleccionar-mascota");
let inputHipodoge = document.getElementById("hipodoge");
let inputCapipepo = document.getElementById("capipepo");
let inputRatigueya = document.getElementById("ratigueya");
let spanMascotaJugador = document.getElementById("mascota-jugador");

let spanMascotaEnemigo = document.getElementById("mascota-enemigo");

let spanVidasJugador = document.getElementById("vidas-jugador");
let spanVidasEnemigo = document.getElementById("vidas-enemigo");

let sectionMensajes = document.getElementById("resultado");
let sectionAtaqueJugador = document.getElementById("ataque-del-jugador");
let sectionAtaqueEnemigo = document.getElementById("ataque-del-enemigo");

let reinicio = document.getElementById("reiniciar");

let ataqueJugador;
let ataqueEnemigo;
let vidasJugador = 3;
let vidasEnemigo = 3;

function iniciarJuego() {
  sectionSeleccionarAtaque.style.display = "none";

  sectionReinicio.style.display = "none";

  botonMascotaJugador.addEventListener("click", seleccionarMascotaJugador);

  botonFuego.addEventListener("click", ataqueFuego);

  botonAgua.addEventListener("click", ataqueAgua);

  botonTierra.addEventListener("click", ataqueTierra);

  botonReiniciar.addEventListener("click", function () {
    location.reload();
  });
}

function seleccionarMascotaJugador() {
  sectionSeleccionarMascota.style.display = "none";

  sectionSeleccionarAtaque.style.display = "flex";

  if (inputHipodoge.checked) {
    spanMascotaJugador.innerHTML = "Hipodoge";
  } else if (inputCapipepo.checked) {
    spanMascotaJugador.innerHTML = "Capipepo";
  } else if (inputRatigueya.checked) {
    spanMascotaJugador.innerHTML = "Ratigueya";
  } else {
    alert("Selecciona una mascota");
    location.reload();
  }

  seleccionarMascotaEnemigo();
}

function seleccionarMascotaEnemigo() {
  let mascotaAleatoria = aleatorio(1, 3);

  if (mascotaAleatoria == 1) {
    spanMascotaEnemigo.innerHTML = "Hipodoge";
  } else if (mascotaAleatoria == 2) {
    spanMascotaEnemigo.innerHTML = "Capipepo";
  } else {
    spanMascotaEnemigo.innerHTML = "Ratigueya";
  }
}

function ataqueFuego() {
  ataqueJugador = "FUEGO";
  ataqueAleatorioEnemigo();
}

function ataqueAgua() {
  ataqueJugador = "AGUA";
  ataqueAleatorioEnemigo();
}

function ataqueTierra() {
  ataqueJugador = "TIERRA";
  ataqueAleatorioEnemigo();
}

function ataqueAleatorioEnemigo() {
  let ataqueAleatorio = aleatorio(1, 3);

  if (ataqueAleatorio == 1) {
    ataqueEnemigo = "FUEGO";
  } else if (ataqueAleatorio == 2) {
    ataqueEnemigo = "AGUA";
  } else {
    ataqueEnemigo = "TIERRA";
  }

  combate();
}

function combate() {
  if (ataqueJugador == ataqueEnemigo) {
    crearMensaje("EMPATE");
  } else if (ataqueJugador == "FUEGO" && ataqueEnemigo == "TIERRA") {
    vidasEnemigo--;
    spanVidasEnemigo.innerHTML = vidasEnemigo;
    crearMensaje("GANASTE");
  } else if (ataqueJugador == "AGUA" && ataqueEnemigo == "FUEGO") {
    vidasEnemigo--;
    spanVidasEnemigo.innerHTML = vidasEnemigo;
    crearMensaje("GANASTE");
  } else if (ataqueJugador == "TIERRA" && ataqueEnemigo == "AGUA") {
    vidasEnemigo--;
    spanVidasEnemigo.innerHTML = vidasEnemigo;
    crearMensaje("GANASTE");
  } else {
    vidasJugador--;
    spanVidasJugador.innerHTML = vidasJugador;
    crearMensaje("PERDISTE");
  }
  revisarVidas(vidasJugador, vidasEnemigo);
}

function revisarVidas(vidasJugador, vidasEnemigo) {
  if (vidasEnemigo == 0) {
    resultadoFinal("FELICIDADES, GANASTE EL JUEGO");
  } else if (vidasJugador == 0) {
    resultadoFinal("LO SIENTO, PERDISTE EL JUEGO");
  }
}

function crearMensaje(resultado) {
  let nuevoAtaqueDelJugador = document.createElement("p");
  let nuevoAtaqueDelEnemigo = document.createElement("p");

  sectionMensajes.innerHTML = resultado;
  nuevoAtaqueDelJugador.innerHTML = ataqueJugador;
  nuevoAtaqueDelEnemigo.innerHTML = ataqueEnemigo;

  sectionAtaqueJugador.appendChild(nuevoAtaqueDelJugador);
  sectionAtaqueEnemigo.appendChild(nuevoAtaqueDelEnemigo);
}

function resultadoFinal(resultadoFinal) {
  reinicio.style.display = "block";

  let parrafo = document.createElement("p");

  parrafo.innerHTML = "Juego Terminado " + resultadoFinal;
  sectionMensajes.appendChild(parrafo);

  reiniciarJuego();
}

function reiniciarJuego() {
  botonFuego.disabled = true;

  botonAgua.disabled = true;

  botonTierra.disabled = true;
}

function aleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}
window.addEventListener("load", iniciarJuego);
