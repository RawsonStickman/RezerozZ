var hoursEl = document.getElementById('hours')
var minutesEl = document.getElementById('minutes')
var secondsEl = document.getElementById('seconds')

// NOVA LÓGICA: Countdown apenas para exibição, sem reset automático
function countdownTimer() {
    // Timer estático de 24 horas apenas para exibição
    // Este timer NÃO afeta o jogo, é apenas visual
    let staticHours = 23;
    let staticMinutes = 59;
    let staticSeconds = 59;

    const interval = setInterval(() => {
        staticSeconds--;
        
        if (staticSeconds < 0) {
            staticSeconds = 59;
            staticMinutes--;
            
            if (staticMinutes < 0) {
                staticMinutes = 59;
                staticHours--;
                
                if (staticHours < 0) {
                    // Reseta o contador visual para 24h
                    staticHours = 23;
                    staticMinutes = 59;
                    staticSeconds = 59;
                }
            }
        }

        hoursEl.innerText = format(staticHours)
        minutesEl.innerText = format(staticMinutes)
        secondsEl.innerText = format(staticSeconds)
    }, 1000)
}

function format(number){
    if (number < 10){
        return '0' + number;
    }
    return number;
}

// ALTERNATIVA: Se você quiser um countdown real até o próximo dia
function countdownToNextDay() {
    const interval = setInterval(() => {
        let now = new Date();
        let tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0); // Meia-noite do próximo dia
        
        let difference = tomorrow - now;

        let hours = Math.floor(difference / (1000 * 60 * 60));
        let minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((difference % (1000 * 60)) / 1000);

        hoursEl.innerText = format(hours)
        minutesEl.innerText = format(minutes)
        secondsEl.innerText = format(seconds)
    }, 1000)
}

// FUNÇÃO PARA RESET MANUAL DO COUNTDOWN (pode ser chamada quando ganhar)
function resetCountdown() {
    hoursEl.innerText = "23"
    minutesEl.innerText = "59"
    secondsEl.innerText = "59"
}

// FUNÇÃO PARA MOSTRAR MENSAGEM PERSONALIZADA NO COUNTDOWN
function showCustomCountdown(message) {
    hoursEl.innerText = "00"
    minutesEl.innerText = "00"
    secondsEl.innerText = "00"
    
    // Função silenciosa, sem console.log
}

// Inicia o countdown estático (apenas visual)
countdownTimer();

// FUNÇÕES DISPONÍVEIS NO CONSOLE PARA DEBUG:
// resetCountdown() - Reseta o timer visual
// showCustomCountdown("mensagem") - Mostra countdown customizado