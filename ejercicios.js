function listarNumero() {
    for (let i = 0; i <=3; i++) {
        console.log(i);
        
    }
}

function ejecutar(numEjecicio) {
    if (numEjecicio == 1) {
        case1: listarNumero();
    }else if (numEjecicio == 2) {
        case2: listarNumerosReversa();
    }else if (numEjecicio == 3){
        caso3: listarPares();
    }else if(numEjecicio == 4){
        caso4: listaImpares();
    }
}

function listarNumerosReversa() {
    for (let i = 3; i >= 0; i--) {
        console.log(i)
        
    }
}

function listarPares() {
    for (let i=0; i <10; i+=2) {
        console.log(i)
    }
}

function listaImpares() {
    for (let i = 1; i <= 10; i+=2) {
        console.log(i)
        
    }
}