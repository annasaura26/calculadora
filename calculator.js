
function sumar(){
    let numero1 = Number(document.getElementById("campo1").value);
    let numero2 = Number(document.getElementById("campo2").value);

    let solucion=numero1 + numero2;
    document.getElementById("resultado").value=solucion
    
    
}

function restar(){
    let numero1 = Number(document.getElementById("campo1").value);
    let numero2 = Number(document.getElementById("campo2").value);

    let solucion = numero1 - numero2;
    document.getElementById("resultado").value=solucion
    
    
       
}

function multiplicar(){
    let numero1 = Number(document.getElementById("campo1").value);
    let numero2 = Number(document.getElementById("campo2").value);

    let solucion = numero1 * numero2;
    document.getElementById("resultado").value=solucion
    
    
    
}

function dividir(){
    let numero1 = Number(document.getElementById("campo1").value);
    let numero2 = Number(document.getElementById("campo2").value);

    let solucion = numero1 / numero2;
    document.getElementById("resultado").value=solucion
   
    
}

function raiz(){
    let numero = Number(document.getElementById("campo1").value);
    let solucion = Math.sqrt(numero);

    document.getElementById("resultado").value=solucion;
    


}

function potencia(){
    let base = Number(document.getElementById("campo1").value);
    let exponente = Number(document.getElementById("campo2").value);
    let solucion = Math.pow(base, exponente);

    document.getElementById("resultado").value=solucion
    
}

function absoluto(){
    let numero = Number(document.getElementById("campo1").value);
    let solucion = Math.abs(numero);

    document.getElementById("resultado").value=solucion;
    
}

function random(){
    let maximo = Number(document.getElementById("campo1").value);
    let minimo = Number(document.getElementById("campo2").value);

    let solucion = Math.random()*(maximo - minimo) + minimo;
    document.getElementById("resultado").value=solucion; 
}


function redondeo(){
    let numero = Number(document.getElementById("campo1").value);
    let solucion=Math.round(numero);
    document.getElementById("resultado").value=solucion; 
}

function redondeoAbajo(){
    let numero = Number(document.getElementById("campo1").value);
    let solucion = Math.floor(numero);
    document.getElementById("resultado").value=solucion; 
}

function redondeoArriba(){
    let numero = Number(document.getElementById("campo1").value);
    let solucion = Math.ceil(numero);
    document.getElementById("resultado").value=solucion; 
}