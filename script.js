const PRECOS = {
    gasolina: 6.69,
    etanol: 5.80,
    diesel: 6.20
};

const selectTipo = document.getElementById('combustivel');
const inputLitros = document.getElementById('litros');
const resultado = document.getElementById('resultado');

const calcular = () => {
    const tipo = selectTipo.value;
    const qtd = parseFloat(inputLitros.value);

    if (!inputLitros.value) {
        resultado.textContent = "R$ 0,00";
        return;
    }

    if (!tipo) {
        alert("Escolha o combustível primeiro!");
        inputLitros.value = "";
        return;
    }

    const total = PRECOS[tipo] * qtd;
    resultado.textContent = "R$ " + total.toFixed(2).replace('.', ',');
};

selectTipo.addEventListener('change', calcular);

inputLitros.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^0-9.]/g, '');
    calcular();
});

document.addEventListener('submit', (e) => e.preventDefault());