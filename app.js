// Lista de videos de 2 a 5 minutos (IDs de YouTube)
const videos = [
    "dQw4w9WgXcQ", // Ejemplo, reemplazar por motivacionales/educativos reales
    "ZXsQAXx_ao0",
    "V-_O7nl0Ii0",
    "hY7m5jjJ9mM"
];

let player;

// Función para obtener un video aleatorio
function getRandomVideo() {
    return videos[Math.floor(Math.random() * videos.length)];
}

// YouTube API Ready
function onYouTubeIframeAPIReady() {
    loadVideo(getRandomVideo());
}

function loadVideo(videoId) {
    player = new YT.Player('video-container', {
        videoId: videoId,
        playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            modestbranding: 1,
            loop: 0
        },
        events: {
            'onStateChange': onPlayerStateChange
        }
    });
}

// Cuando el video termina, cargar otro
function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.ENDED) {
        loadVideo(getRandomVideo());
    }
}

// Al tocar la pantalla, activar sonido
document.body.addEventListener("click", () => {
    if (player && player.isMuted()) {
        player.unMute();
    }
});
