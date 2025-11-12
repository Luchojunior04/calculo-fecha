
function updateCountdown() {
    const calculationDate = new Date(document.getElementById('fecha inicio').value).getTime();
    const now = new Date(document.getElementById('fecha fin').value).getTime();
    const gap = now - calculationDate;

    const second = 1000;
    const minute = second * 60;
    const hour = minute * 60;
    const day = hour * 24;
   
    const textDay = Math.floor(gap / day);
    const textHour = Math.floor(gap/(hour) % 24);
    const textMinute = Math.floor(gap/(minute) % 60);
    const textSecond = Math.floor(gap/( second) % 60);

    document.getElementById('dia').innerText = textDay;
    document.getElementById('hora').innerText = textHour;
    document.getElementById('minuto').innerText = textMinute;
    document.getElementById('segundo').innerText = textSecond;

    
    
}

const button = document.getElementById('calcular')    

button.addEventListener('click', updateCountdown)

updateCountdown();


