const readline = require("readline");

const CODIGO = "4729";
const MAX_INTENTOS = 3;
const SEGUNDOS_BLOQUEO = 30;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let intentos = 0;
let bloqueadoHasta = 0; // momento en que termina el bloqueo

console.log("🚪 La puerta está cerrada.");
console.log("Ingresa el código de 4 dígitos y presiona Enter:");

rl.on("line", (entrada) => {
  const ahora = Date.now();

  if (ahora < bloqueadoHasta) {
    const faltan = Math.ceil((bloqueadoHasta - ahora) / 1000);
    console.log(`⏳ Puerta bloqueada. Espera ${faltan} segundos.`);
    return;
  }

  if (entrada.trim() === CODIGO) {
    console.log("✅ Contraseña correcta, bienvenido.");
    rl.close();
    return;
  }

  intentos++;

  if (intentos < MAX_INTENTOS) {
    console.log(`❌ Código incorrecto. Te quedan ${MAX_INTENTOS - intentos} intentos.`);
    return;
  }

  // Se acabaron los intentos: bloquear
  intentos = 0;
  bloqueadoHasta = ahora + SEGUNDOS_BLOQUEO * 1000;
  console.log(`🔒 Demasiados intentos. Bloqueado por ${SEGUNDOS_BLOQUEO} segundos.`);

  setTimeout(() => {
    console.log("🔓 Ya puedes volver a intentarlo. Ingresa el código:");
  }, SEGUNDOS_BLOQUEO * 1000);
});
