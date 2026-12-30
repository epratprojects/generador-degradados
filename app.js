const color1 = document.querySelector('#color1');
const color2 = document.querySelector('#color2');
const angulo = document.querySelector('#angulo');
const vista = document.querySelector('#vista');
const codigo = document.querySelector('#codigo');
const aviso = document.querySelector('#aviso');

// Una sola función dibuja la pantalla a partir de los tres valores.
function actualizar() {
  const degradado = `linear-gradient(${angulo.value}deg, ${color1.value}, ${color2.value})`;
  vista.style.background = degradado;
  codigo.value = `background: ${degradado};`;
  document.querySelector('#hex1').textContent = color1.value;
  document.querySelector('#hex2').textContent = color2.value;
  document.querySelector('#grados').textContent = `${angulo.value}°`;
  aviso.textContent = '';
}

// Un color es un número entre 000000 y ffffff en hexadecimal.
function colorAleatorio() {
  const numero = Math.floor(Math.random() * 0x1000000);
  return '#' + numero.toString(16).padStart(6, '0');
}

function combinacionAleatoria() {
  color1.value = colorAleatorio();
  color2.value = colorAleatorio();
  angulo.value = Math.floor(Math.random() * 361);
  actualizar();
}

async function copiarCSS() {
  try {
    await navigator.clipboard.writeText(codigo.value);
    aviso.textContent = 'CSS copiado.';
  } catch {
    // Si el navegador bloquea el portapapeles, se deja el texto seleccionado.
    codigo.select();
    aviso.textContent = 'No se pudo copiar. Pulsa Cmd+C (o Ctrl+C) con el texto seleccionado.';
  }
}

[color1, color2, angulo].forEach((control) => control.addEventListener('input', actualizar));
document.querySelector('#aleatorio').addEventListener('click', combinacionAleatoria);
document.querySelector('#copiar').addEventListener('click', copiarCSS);
actualizar();
