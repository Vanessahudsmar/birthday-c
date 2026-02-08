
const dataFesta = new Date("2026-02-28T08:00:00").getTime();


const atualizar = () => {
    const agora = new Date().getTime();
    const dist = dataFesta - agora;

    if (dist < 0) {
        document.getElementById("contador").innerHTML = "🎉 A FESTA É HOJE!";
        return;
    }

    const dias = Math.floor(dist / (1000 * 60 * 60 * 24));
    const horas = Math.floor((dist % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((dist % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((dist % (1000 * 60)) / 1000);

    document.getElementById("contador").innerHTML = 
        `⏳ Faltam ${dias}d ${horas}h ${minutos}m ${segundos}s`;
};
setInterval(atualizar, 1000);
atualizar();


const canvas = document.getElementById("bolinhas");
const ctx = canvas.getContext("2d");
let bolas = [];

const redimensionar = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
};
window.addEventListener('resize', redimensionar);
redimensionar();

for(let i=0; i<30; i++) {
    bolas.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 5 + 2,
        v: Math.random() * 0.6 + 0.2
    });
}

function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(173, 216, 230, 0.4)";
    bolas.forEach(b => {
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        b.y += b.v;
        if (b.y > canvas.height) b.y = -10;
    });
    requestAnimationFrame(animar);
}
animar();


window.onload = () => {

    for (let i = 0; i < 80; i++) {
        let c = document.createElement("div");
        c.className = "confete";
        c.style.left = Math.random() * 100 + "vw";
        c.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 60%)`;
        c.style.animationDuration = (Math.random() * 3 + 2) + "s";
        document.body.appendChild(c);
    }

};