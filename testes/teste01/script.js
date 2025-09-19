const texto = document.getElementById('texto');
const botao = document.getElementById('botao');
botao.addEventListener('click', function () {
    texto.textContent = 'Nada! HAHAHAHA'
    botao.textContent = 'Ou será que sim?'
})

const textoCor = document.getElementById('textoCor');
const botaoCor = document.getElementById('botaoCor')
botaoCor.addEventListener('click', function () {
    textoCor.style.color = 'blue';
})