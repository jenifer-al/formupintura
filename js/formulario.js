

//iclicamos constantes no varian

const COBERTURA = 12;


//realizamos las operaciones

function calcularlitros() {
    // 1. "inputAlto" es el objeto del formulario (la caja)
    const inputAlto = document.getElementById("alto");
    const inputAncho = document.getElementById("ancho");
    const inputManos = document.getElementById("manos");
    const elementoResultado = document.getElementById("resultado");

    // 2. "alto" es solo el número decimal que sacamos de la caja
    let alto = parseFloat(inputAlto.value);
    let ancho = parseFloat(inputAncho.value);
    let manos = parseFloat(inputManos.value);

    // 3. Realizamos el cálculo
    let areaTotal = alto * ancho;
    let litrosNecesarios = (areaTotal * manos) / COBERTURA;

    // 4. Escribimos el número en el elemento del HTML
    elementoResultado.innerText = litrosNecesarios.toFixed(2);
}