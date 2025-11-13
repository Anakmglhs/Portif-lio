// === FUNDO ANIMADO COM PARTÍCULAS ROXAS ===
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = innerWidth;
canvas.height = innerHeight;

const particles = [];
const num = 100;

// Criar partículas
for (let i = 0; i < num; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 3 + 1,
    speedX: (Math.random() - 0.5) * 1.2,
    speedY: (Math.random() - 0.5) * 1.2,
    color: `rgba(228, 208, 247, ${Math.random() * 0.8 + 0.2})` // tons lilás translúcidos
  });
}

let mouse = { x: null, y: null };

// Atualiza posição do mouse
window.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

// Função de animação
function animate() {
  ctx.fillStyle = "rgba(95, 75, 139, 0.15)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    // Movimento base
    p.x += p.speedX;
    p.y += p.speedY;

    // Bordas
    if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
    if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

    // Interação com o mouse (repulsão suave)
    const dx = p.x - mouse.x;
    const dy = p.y - mouse.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < 100) {
      p.x += dx / 10;
      p.y += dy / 10;
    }

    // Desenho
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });

  requestAnimationFrame(animate);
}

animate();

// Redimensiona canvas
window.addEventListener("resize", () => {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
});

function mascara_telefone() {

  var tel_formatado = document.getElementById("telefone").value
  localStorage.setItem("telefone", tel_formatado) 

  if (tel_formatado[0] != "(") {
      if (tel_formatado[0] != undefined) {
          document.getElementById("telefone").value = "(" + tel_formatado[0];
      }
  }

  if (tel_formatado[3] != ")") {
      if (tel_formatado[3] != undefined) {
          document.getElementById("telefone").value = tel_formatado.slice(0, 3) + ")" + tel_formatado[3]
      }
  }

  if (tel_formatado[9] != "-") {
      if (tel_formatado[9] != undefined) {
          document.getElementById("telefone").value = tel_formatado.slice(0, 9) + "-" + tel_formatado[9]
      }
  }
}

// === MODAL HABILIDADES ===
const textosHabilidade = {
  "C#": "Linguagem usada para criar programas e sistemas.",
  "CSS3": "Responsável pelo visual e design das páginas.",
  "HTML5": "Define a estrutura dos sites.",
  "JavaScript": "Dá vida e interatividade ao site.",
  "MySQL": "Banco de dados para armazenar informações.",
  "Linux": "Sistema operacional leve e muito usado por devs.",
  "Canva": "Ferramenta para criar artes e posts facilmente.",
  "Figma": "Usado para criar protótipos e interfaces."
};

function abrirModal(nomeHabilidade) {
  const modal = document.getElementById("modal");
  document.getElementById("tituloModal").textContent = nomeHabilidade;
  document.getElementById("textoModal").textContent = textosHabilidade[nomeHabilidade];
  modal.showModal();
}

function fecharModal() {
  document.getElementById("modal").close();
}

// === BOTÃO DE MODO ESCURO ===
const toggle = document.getElementById('darkToggle');
toggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  toggle.textContent = document.body.classList.contains('dark') ? '🌙' : '☀️'; 
});