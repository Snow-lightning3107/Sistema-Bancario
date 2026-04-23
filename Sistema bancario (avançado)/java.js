function conta(){
    let funcao = Number(document.getElementById("fucao").value);
    let saldo = 1000;
    switch (conta) {
        case 1:
            mensagem = "Você tem R$:" + saldo;
            break;
            case 2:
                mensagem = "Quanto do seu saldo você quer sacar?";
                let valors = parseFloat(document.getElementById("saque").value);
                let total = saldo - valors;
                if (saldo <=1000) {
                mensagem = "O saldo que sobrou foi R$:" +total;
                } else {
                    mensagem = "Você não tem saldo suficiente para sacar esse valor";
                } break;
                case 3:
                    mensagem = "Quanto você quer depositar?";
                    let acresimo = parseFloat(document.getElementById("acresentar").value);
                    let total2 = saldo + acresimo;
                    mensagem = "Você acreentou R$:" + total2;
                    break;
                    default:
                        mensagem = "diga o que quer";
    }
    document.getElementById("resultado").innerHTML = mensagem;
}