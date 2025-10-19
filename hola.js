'use strict';

document.getElementById('btnCheckAge').addEventListener('click', checkAge);
document.getElementById('btnCheckDob').addEventListener('click', checkDob);
document.getElementById('btnFor').addEventListener('click', showForLoop);
document.getElementById('btnWhile').addEventListener('click', showWhileLoop);
document.getElementById('btnDoWhile').addEventListener('click', showDoWhileLoop);

function checkAge() {
  const ageInput = document.getElementById('age').value;
  const out = document.getElementById('resultAge');
  const age = Number(ageInput);

  if (!ageInput || Number.isNaN(age) || age < 0) {
    out.textContent = 'Introduce una edad válida.';
    return;
  }

  // if / if-else
  if (age >= 18) {
    out.textContent = 'Eres mayor de edad.';
  } else {
    out.textContent = 'Eres menor de edad.';
  }

  // operador ternario (ejemplo adicional)
  const permiso = age >= 18 ? 'Puedes acceder a contenidos para adultos.' : 'Acceso restringido.';
  out.textContent += ' — ' + permiso;
}

function checkDob() {
  const dobVal = document.getElementById('dob').value;
  const out = document.getElementById('resultDob');
  if (!dobVal) {
    out.textContent = 'Selecciona tu fecha de nacimiento.';
    return;
  }
  const dob = new Date(dobVal);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  if (age < 0) {
    out.textContent = 'Fecha futura no válida.';
    return;
  }
  // ejemplo if-else
  out.textContent = `Tienes ${age} años. ${age >= 18 ? 'Adulto' : 'No adulto'}.`;
}

function showForLoop() {
  const out = document.getElementById('forResult');
  let html = '<ul>';
  for (let i = 1; i <= 10; i++) {
    html += `<li>Hola mundo ${i}</li>`; // uso del for
  }
  html += '</ul>';
  out.innerHTML = html;
}

function showWhileLoop() {
  const out = document.getElementById('whileResult');
  let i = 5;
  const parts = [];
  while (i > 0) { // ejemplo while
    parts.push(`Cuenta regresiva: ${i}`);
    i--;
  }
  out.innerHTML = '<p>' + parts.join(' — ') + '</p>';
}

function showDoWhileLoop() {
  const out = document.getElementById('doWhileResult');
  let n = 0;
  const parts = [];
  do { // se ejecuta al menos una vez
    n++;
    parts.push(`Iteración ${n}`);
  } while (n < 3);
  out.innerHTML = '<p>' + parts.join(', ') + '</p>';
}