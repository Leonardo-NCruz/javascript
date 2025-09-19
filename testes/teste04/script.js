function ehPalindromo(palavra) {
      let palavraFormatada = palavra.toLowerCase();
      let palavraInvertida = palavraFormatada.split('').reverse().join('');
      return palavraFormatada === palavraInvertida;
    }

    function verificarPalindromo() {
      const entrada = document.getElementById("entrada").value.trim();

      if (entrada === "") {
        document.getElementById("resultado").textContent = "Por favor, digite uma palavra.";
        return;
      }

      const resultado = ehPalindromo(entrada)
        ? `"${entrada}" é um palíndromo! ✅`
        : `"${entrada}" não é um palíndromo. ❌`;

      document.getElementById("resultado").textContent = resultado;
    }