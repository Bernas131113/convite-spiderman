// Variáveis para guardar as escolhas (com os valores pré-definidos)
let selectedDay = "Sexta-feira (dia 15)";
let selectedTime = "21:00";

// Função para abrir o envelope
function openEnvelope() {
    const envelope = document.querySelector('.envelope');
    envelope.classList.add('open');

    const instruction = document.querySelector('.instruction');
    if (instruction) instruction.remove();

    setTimeout(createFlowers, 500);

    setTimeout(() => {
        const stageEnvelope = document.getElementById('stage-envelope');
        stageEnvelope.classList.remove('active');
        stageEnvelope.classList.add('stage-background');

        const stageQuestion = document.getElementById('stage-question');
        stageQuestion.classList.remove('hidden');
        stageQuestion.classList.add('active');
    }, 2000);
}

// Criar flores que sobem pelo ecrã
function createFlowers() {
    const container = document.getElementById('flowers-container');
    const flowerTypes = ['🌸', '🌺', '🌼', '🌷', '🌻'];
    const amount = 50000;

    for (let i = 0; i < amount; i++) {
        setTimeout(() => {
            const flower = document.createElement('div');
            flower.classList.add('flower');
            flower.innerText = flowerTypes[Math.floor(Math.random() * flowerTypes.length)];
            
            flower.style.left = Math.random() * 100 + 'vw';
            flower.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            container.appendChild(flower);
            
            setTimeout(() => {
                flower.remove();
            }, 5000);
        }, i * 50);
    }
}

// Botão "Não" a fugir
function moveNoButton(e) {
    if (e) e.preventDefault();
    
    const btn = document.getElementById('btn-no');
    const maxX = window.innerWidth - btn.offsetWidth - 20;
    const maxY = window.innerHeight - btn.offsetHeight - 20;
    
    const randomX = Math.max(20, Math.floor(Math.random() * maxX));
    const randomY = Math.max(20, Math.floor(Math.random() * maxY));
    
    btn.style.position = 'fixed';
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
}

// Avançar para a seleção de datas
function showDateSelection() {
    document.getElementById('stage-question').classList.remove('active');
    document.getElementById('stage-question').classList.add('hidden');
    
    document.getElementById('stage-envelope').classList.remove('stage-background');
    document.getElementById('stage-envelope').classList.add('hidden');
    
    document.getElementById('stage-date').classList.remove('hidden');
    document.getElementById('stage-date').classList.add('active');
}

// Função para quando ela clica num dos dias
function selectDay(dayString, btnElement) {
    selectedDay = dayString;
    
    const allDayButtons = document.querySelectorAll('.day-btn');
    allDayButtons.forEach(btn => btn.classList.remove('active-day'));
    
    btnElement.classList.add('active-day');
}

// Função NOVA para quando ela clica numa das horas
function selectTime(timeString, btnElement) {
    selectedTime = timeString;
    
    const allTimeButtons = document.querySelectorAll('.time-btn');
    allTimeButtons.forEach(btn => btn.classList.remove('active-time'));
    
    btnElement.classList.add('active-time');
}

// Confirmar e enviar
function confirmAndSend() {
    // Usa as variáveis dos botões!
    const day = selectedDay; 
    const time = selectedTime;
    
    // --- ATENÇÃO: AQUI VAI O TEU NÚMERO ---
    const teuNumero = "351962865513"; 
    
    const mensagem = `Olá Rei! Já estou pronta para pagar a dívida do Spider-Man! Vamos na ${day} às ${time}. `;
    
    const linkWhatsapp = `https://wa.me/${teuNumero}?text=${encodeURIComponent(mensagem)}`;
    
    const allStages = document.querySelectorAll('.stage');
    allStages.forEach(stage => {
        stage.classList.remove('active', 'stage-background');
        stage.classList.add('hidden');
    });

    window.location.href = linkWhatsapp;
}