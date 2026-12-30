
const canvas = document.getElementById("networkCanvas");
const ctx = canvas.getContext("2d");

let width, height;
let particles = [];

const particleCount = 110;
const connectionDistance = 140;

// 마우스 정보
const mouse = {
    x: null,
    y: null,
    radius: 160
};

// 화면 크기 설정
function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

// 마우스 위치 감지
window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

window.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

// 모바일 터치
window.addEventListener("touchmove", (e) => {
    mouse.x = e.touches[0].clientX;
    mouse.y = e.touches[0].clientY;
}, { passive: true });

window.addEventListener("touchend", () => {
    mouse.x = null;
    mouse.y = null;
});

// 파티클 생성
class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;

        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;

        this.radius = Math.random() * 1.5 + 1;
    }

    move() {
        this.x += this.vx;
        this.y += this.vy;

        // 마우스와의 거리 계산
        if (mouse.x !== null && mouse.y !== null) {
            const dx = this.x - mouse.x;
            const dy = this.y - mouse.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            // 마우스 주변 점 밀어내기
            if (distance < mouse.radius && distance > 0) {
                const force = (mouse.radius - distance) / mouse.radius;

                this.x += (dx / distance) * force * 3;
                this.y += (dy / distance) * force * 3;
            }
        }

        // 화면 경계 처리
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(220, 235, 255, 0.85)";
        ctx.fill();
    }
}

// 파티클 초기화
function init() {
    resizeCanvas();

    particles = [];

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

// 점끼리 연결
function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < connectionDistance) {
                const opacity = 1 - distance / connectionDistance;

                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);

                ctx.strokeStyle =
                    `rgba(130, 170, 220, ${opacity * 0.35})`;

                ctx.lineWidth = 0.7;
                ctx.stroke();
            }
        }
    }
}

// 마우스와 가까운 점 연결
function connectMouse() {
    if (mouse.x === null || mouse.y === null) return;

    particles.forEach(particle => {
        const dx = particle.x - mouse.x;
        const dy = particle.y - mouse.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius) {
            const opacity = 1 - distance / mouse.radius;

            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(particle.x, particle.y);

            ctx.strokeStyle =
                `rgba(180, 210, 255, ${opacity * 0.6})`;

            ctx.lineWidth = 0.8;
            ctx.stroke();
        }
    });
}

// 애니메이션
function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => {
        particle.move();
        particle.draw();
    });

    connectParticles();
    connectMouse();

    requestAnimationFrame(animate);
}

// 실행
init();
animate();


window.addEventListener("resize", init);

