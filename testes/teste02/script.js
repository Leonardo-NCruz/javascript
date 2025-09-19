function calcular() {
    var um = document.getElementById ('txtum')
    var dois = document.getElementById ('txtdois')
    var tres = document.getElementById ('txttres')
    var a = Number(um.value)
    var b = Number(dois.value)
    var c = Number(tres.value)
    var media = (a + b + c) / 3

    if (a < 0 || a > 10 || b < 0 || b > 10 || c < 0 || c > 10 ) {
        window.alert ('Não é possível calcular a média com esse valor!')
    } else if (media < 5) {
        window.alert (`Sua média é ${media}, você REPROVOU!`)
    } else if (media >= 5 && media < 7) {
        window.alert (`Sua média é ${media}, você está em RECUPERAÇÃO`)
    } else {
        window.alert (`Sua média é ${media}, você está APROVADO!`)
    }
    res.innerHTML=(`Sua média é ${media}!`)
}