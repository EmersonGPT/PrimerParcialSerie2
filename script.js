let notas = [];
let nota;

do {
    nota = parseFloat(prompt("Ingrese una nota (0 para terminar):"));
    if (nota !== 0) {
        notas.push(nota);
    }
} while (nota !== 0);

let resultado = document.getElementById("resultado");

if (notas.length > 0) {
    let suma = 0;
    for (let i = 0; i < notas.length; i++) {
        suma += notas[i];
    }
    let promedio = suma / notas.length;

    let mayores7 = 0;
    let entre4y7 = 0;
    let menores4 = 0;

    for (let i = 0; i < notas.length; i++) {
        if (notas[i] > 7) {
            mayores7++;
        } else if (notas[i] >= 4 && notas[i] < 7) {
            entre4y7++;
        } else if (notas[i] < 4) {
            menores4++;
        }
    }

    let mensaje = "";
    if (promedio > 7 && promedio <= 10) {
        mensaje = "PROMOCIONADO";
    } else if (promedio >= 4 && promedio < 7) {
        mensaje = "REGULAR";
    } else if (promedio > 0 && promedio < 4) {
        mensaje = "REPROBADO";
    } else {
        mensaje = "ERROR EN PROMEDIO";
    }

    resultado.innerHTML = 
        "Promedio: " + promedio.toFixed(2) + "<br>" +
        "Estado: " + mensaje + "<br>" +
        "Notas mayores a 7: " + mayores7 + "<br>" +
        "Notas entre 4 y 7: " + entre4y7 + "<br>" +
        "Notas menores a 4: " + menores4;
} else {
    resultado.innerHTML = "No se ingresaron notas.";
}
