function tabuada() {
            var num = document.getElementById('txtnum');
            var numero = Number(num.value);
            var res = document.getElementById('res');

            // Verifica se o número está entre 1 e 10
            if (numero < 1 || numero > 10) {
                window.alert('Número inválido. Tente novamente.');
                res.innerHTML = ''; // limpa o resultado anterior
                return; // sai da função
            }

            res.innerHTML = `<h3>Tabuada do ${numero}:</h3>`;
            for (var a = 1; a <= 10; a++) {
                res.innerHTML += `${numero} x ${a} = ${numero * a}<br>`;
            }
        }
