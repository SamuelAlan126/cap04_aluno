const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    let nome = frm.inNome.value;
    let sexo = frm.sexo.value;
    let altura = parseFloat(frm.inAltura.value);
    let pesoIdeal;

    if (sexo === 'Masculino') {
        pesoIdeal = (72.7 * altura) - 58;
    } else {
        pesoIdeal = (62.1 * altura) - 44.7;
    }

    resp.textContent = `${nome}, seu peso ideal é ${pesoIdeal.toFixed(2)} kg`;
});