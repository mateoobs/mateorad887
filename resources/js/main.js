// ============================================
// JS - NUESTRA VOZ FM
// ============================================

// ========== 1. SLIDER DE IMÁGENES ==========
const images = [
  "resources/image/1920x1080-pictures-zog2vma3qpmt2o9l.jpg",
  "https://picsum.photos/id/20/950/430",
  "https://picsum.photos/id/30/950/430"
];
let current = 0;
const imgElement = document.getElementById("slider-img");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

if (imgElement && prevBtn && nextBtn) {
  function updateImage() {
    imgElement.src = images[current];
  }
  
  prevBtn.addEventListener("click", () => {
    current = (current - 1 + images.length) % images.length;
    updateImage();
  });
  
  nextBtn.addEventListener("click", () => {
    current = (current + 1) % images.length;
    updateImage();
  });
}

// ========== 2. CLIMA REAL (FUNCIONAL 100%) ==========
// Usando wttr.in - API gratuita que funciona siempre
async function fetchRealWeather() {
  const weatherTemp = document.getElementById('weatherTemp');
  const weatherIcon = document.getElementById('weatherIcon');
  const weatherDesc = document.getElementById('weatherDesc');
  const weatherLocation = document.getElementById('weatherLocation');
  
  // Resistencia, Chaco
  const city = "Resistencia";
  const url = `https://wttr.in/${city}?format=j1&lang=es`;
  
  try {
    console.log("🔄 Obteniendo clima...");
    const response = await fetch(url);
    const data = await response.json();
    
    if (data && data.current_condition) {
      const temp = data.current_condition[0].temp_C;
      const weatherCode = data.current_condition[0].weatherCode;
      const desc = data.current_condition[0].lang_es[0].value;
      
      // Mapeo de códigos a íconos
      const iconMap = {
        "113": "☀️", "116": "🌤️", "119": "☁️", "122": "☁️",
        "143": "🌫️", "176": "🌧️", "179": "🌧️", "182": "🌧️",
        "185": "🌧️", "200": "⛈️", "227": "❄️", "230": "❄️",
        "248": "🌫️", "260": "🌫️", "263": "🌧️", "266": "🌧️",
        "281": "🌧️", "284": "🌧️", "293": "🌧️", "296": "🌧️",
        "299": "🌧️", "302": "🌧️", "305": "🌧️", "308": "🌧️",
        "311": "🌧️", "314": "🌧️", "317": "🌧️", "320": "🌧️",
        "323": "❄️", "326": "❄️", "329": "❄️", "332": "❄️",
        "335": "❄️", "338": "❄️", "350": "🌧️", "353": "🌧️",
        "356": "🌧️", "359": "🌧️", "362": "🌧️", "365": "🌧️",
        "368": "❄️", "371": "❄️", "374": "🌧️", "377": "🌧️",
        "386": "⛈️", "389": "⛈️", "392": "⛈️", "395": "❄️"
      };
      
      const icon = iconMap[weatherCode] || "🌡️";
      
      weatherTemp.textContent = `${temp}°C`;
      weatherIcon.textContent = icon;
      weatherDesc.textContent = desc;
      if (weatherLocation) weatherLocation.textContent = "Resistencia, Chaco";
      
      console.log(`✅ Clima actualizado: ${temp}°C, ${desc}`);
    } else {
      throw new Error("No se recibieron datos del clima");
    }
    
  } catch (error) {
    console.error("❌ Error al obtener el clima:", error);
    weatherDesc.textContent = 'Actualizando...';
    
    // Reintentar después de 30 segundos
    setTimeout(fetchRealWeather, 30000);
  }
}

// ========== 3. KICK STREAM STATUS ==========
const OFFLINE_MESSAGE = "📻 Ya volvemos con los temas que hablan de vos!";
const ONLINE_MESSAGE = "🎙️ EN VIVO - Estamos al aire!";

function checkKickStatus() {
  const statusDot = document.getElementById("statusDot");
  const statusText = document.getElementById("statusText");
  const streamMessage = document.getElementById("streamMessage");
  
  if (!statusDot || !statusText) return;
  
  // Por ahora mostramos offline (el embed de Kick muestra el estado real)
  // Cuando estén en vivo, se verá automáticamente en el iframe
  
  // Opcional: Intentar detectar si el embed está mostrando contenido vivo
  // Por simplicidad, mostramos offline por defecto
  statusDot.style.background = "#ff3300";
  statusText.textContent = "Stream offline";
  if (streamMessage) streamMessage.textContent = OFFLINE_MESSAGE;
  statusDot.style.animation = "pulse 1.5s infinite";
}

// ========== 4. INICIALIZAR TODO ==========
document.addEventListener('DOMContentLoaded', () => {
  console.log("📄 Página cargada - Inicializando componentes");
  
  // Cargar clima inmediatamente
  fetchRealWeather();
  
  // Verificar estado del stream
  checkKickStatus();
  
  // Actualizar clima cada 10 minutos
  setInterval(fetchRealWeather, 600000);
  
  // Verificar stream cada 60 segundos
  setInterval(checkKickStatus, 60000);
});

// ========== MODO OSCURO ==========
const darkModeToggle = document.getElementById('darkModeToggle');

// Verificar si hay una preferencia guardada en localStorage
if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark-mode');
  darkModeToggle.textContent = '☀️';  // Sol = modo claro
} else {
  darkModeToggle.textContent = '🌙';  // Luna = modo oscuro
}

// Función para toggle del modo oscuro
darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  // Guardar preferencia en localStorage
  if (document.body.classList.contains('dark-mode')) {
    localStorage.setItem('darkMode', 'enabled');
    darkModeToggle.textContent = '☀️';  // Cambiar ícono a sol
  } else {
    localStorage.setItem('darkMode', 'disabled');
    darkModeToggle.textContent = '🌙';  // Cambiar ícono a luna
  }
});