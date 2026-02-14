const CHANNEL_NAME = "david_sousa92";

async function checkStreamStatus() {
    const badge = document.getElementById('status-badge');
    const statusText = badge.querySelector('.status-text');

    try {
        // Usando a API pública decapi.me para verificar se está online (retorna texto)
        const response = await fetch(`https://decapi.me/twitch/uptime/${CHANNEL_NAME}`);
        const data = await response.text();

        console.log("Twitch Status API Response:", data);

        if (data.includes("offline")) {
            setOffline();
        } else {
            // Se retornar qualquer coisa diferente de offline (ex: "1 hour, 20 mins"), está ao vivo!
            setOnline();
        }
    } catch (error) {
        console.error("Erro ao verificar status da Twitch:", error);
        setOffline(); // Assume offline em caso de erro
    }
}

function setOnline() {
    const badge = document.getElementById('status-badge');
    const statusText = badge.querySelector('.status-text');
    
    badge.classList.remove('offline');
    badge.classList.add('online');
    statusText.textContent = "AO VIVO";
}

function setOffline() {
    const badge = document.getElementById('status-badge');
    const statusText = badge.querySelector('.status-text');

    badge.classList.remove('online');
    badge.classList.add('offline');
    statusText.textContent = "OFFLINE";
}


// Manual toggle for testing (Mantendo a tecla H como debug)
function toggleStatus() {
    const badge = document.getElementById('status-badge');
    if (badge.classList.contains('offline')) {
        setOnline();
    } else {
        setOffline();
    }
}

// Inicializa a verificação ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    checkStreamStatus();
    // Verifica a cada 60 segundos
    setInterval(checkStreamStatus, 60000);
});

// Optional: Add some slight interactive parallax on mouse move for desktop
document.addEventListener('mousemove', (e) => {
    const orbs = document.querySelectorAll('.orb');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

// Secret Keyboard Shortcut to Toggle Status
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'h') {
        toggleStatus();
    }
});
