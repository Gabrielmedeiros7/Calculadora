const visor = document.getElementById('resultado');

function insert(numero) {

    let num = visor.textContent;

    visor.innerHTML = num + numero;
};

function clean() {
    visor.textContent ='';
}

function back() {
    
    let numVisor = visor.textContent;

    visor.innerHTML = numVisor.substring(0, numVisor.length -1)
}

function calculo() {
    
    let num = visor.textContent;

    let resul = eval(num);

    visor.innerHTML = resul;

}