let tabuada = Number(prompt("digite um numero"));

if (isNaN(tabuada)) {
    alert("insira um numero real");
} else{
    let mensagem = `tabuada do${tabuada}`;

    for (let i = 1; i <= 10; i++) {
    mensagem += `${tabuada} x ${i} = ${tabuada *i} | `;
    }
    alert(mensagem);
}