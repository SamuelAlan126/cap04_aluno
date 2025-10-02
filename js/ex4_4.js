const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    let horaBrasil = parseFloat(frm.inHoraBrasil.value);
    let horaFranca = horaBrasil - 5;

    if (horaFranca < 0) {
        horaFranca += 24;
    }

    resp.textContent = `Horário na França: ${horaFranca.toFixed(2)} horas`;
});