
// Canvas and UI setup
const canvas = document.querySelector('#canvas1');
const shapeSelect = document.querySelector('#shape-select');
const costumColor = document.querySelector('#costum-color');
const ctx = canvas.getContext('2d');

let color = 'black';
let shape = 'circle';
const particlesArray = [];

// Utility to set canvas size
function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
setCanvasSize();

// Event listeners
costumColor.addEventListener('change', () => {
    color = costumColor.value;
});

shapeSelect.addEventListener('change', () => {
    shape = shapeSelect.value;
});

window.addEventListener('resize', () => {
    setCanvasSize();
    // Optional: clear canvas or redraw background
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});

const mouse = {
    x: undefined,
    y: undefined,
};

canvas.addEventListener('click', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
    for (let k = 0; k < 10; k++) {
        particlesArray.push(new Particle(mouse.x, mouse.y, shape, color));
    }
});

canvas.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
    // Uncomment to spawn particles on mouse move
    // for (let k = 0; k < 10; k++) {
    //     particlesArray.push(new Particle(mouse.x, mouse.y, shape, color));
    // }
});

// Particle class with shape support
class Particle {
    constructor(x, y, shape, color) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 10 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.speedY = Math.random() * 2 - 1;
        this.shape = shape;
        this.color = color;
        if (this.size > 0.2) this.size -= 0.1;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
    }
    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        if (this.shape === 'circle') {
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        } else if (this.shape === 'square') {
            ctx.rect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
        } else if (this.shape === 'triangle') {
            ctx.moveTo(this.x, this.y - this.size);
            ctx.lineTo(this.x - this.size, this.y + this.size);
            ctx.lineTo(this.x + this.size, this.y + this.size);
            ctx.closePath();
        } else {
            // Default to circle
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        }
        ctx.fill();
    }
}

function handleParticles() {
    for (let j = 0; j < particlesArray.length; j++) {
        particlesArray[j].update();
        particlesArray[j].draw();
        if (particlesArray[j].size <= 0.3) {
            particlesArray.splice(j, 1);
            j--;
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    handleParticles();
    requestAnimationFrame(animate);
}
animate();