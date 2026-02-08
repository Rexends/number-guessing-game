let intentos = 9;
let posicion = "";

function random(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let numeroSecreto = random(0, 100);

function comprobar(){
    let inter = Number(document.getElementById('inter').value);
    let parrafo = document.getElementById('result');
    let posicion
    let numeroIn = true
    if (inter === 0){
        numeroIn = false
        posicion = "Debes de colocar un número"
        parrafo.textContent =  posicion;
    }
    if (inter < 1 || inter > 100){
    posicion = "El número no está en los parámetros, ";
    } else if (inter < numeroSecreto){
        posicion = "El número debe ser más alto, ";
    } else if (inter > numeroSecreto){
        posicion = "El número debe ser más bajo, ";
    }

    if (inter === numeroSecreto){
        document.getElementById("result").style.color = "#3aff33";
        parrafo.textContent = "Lo conseguiste";
        return;
    } else if (numeroIn === true){
        intentos--;
        document.getElementById("result").style.color = "#DC2626";
        parrafo.textContent = "Sigue intentando. "+ posicion +"Intentos restantes: " + intentos;
    }

    if (intentos === 0){
        parrafo.textContent = "Perdiste. El número era: " + numeroSecreto;
    }
}
