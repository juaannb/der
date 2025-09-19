class FlowerAnimation {
    constructor() {
        this.canvas = document.getElementById('flowerCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.flowers = [];
        this.petals = [];
        this.animationId = null;
        this.petalTypes = [
            { color: '#FFD700', accent: '#FFA500', name: 'Dorado' },
            { color: '#FF69B4', accent: '#FF1493', name: 'Rosa' },
            { color: '#FF6347', accent: '#FF4500', name: 'Naranja' },
            { color: '#9370DB', accent: '#8A2BE2', name: 'Púrpura' },
            { color: '#00CED1', accent: '#008B8B', name: 'Turquesa' },
            { color: '#32CD32', accent: '#228B22', name: 'Verde' }
        ];
        this.currentPetalType = 0;
        this.messages = [
            "✨ Que cada pétalo te traiga alegría ✨",
            "🌻 Unos mensajes para ti 🌻",
            "🌸 Momentos de felicidad para ti 🌸",
            "🌺 Sonrisas para ti 🌺",
            "🌼 Días llenos de color en tu dia a dia 🌼",
            "🌻 Mucha amistad para ti 🌻",
            "✨ Que cada dia sea mejor para ti ✨",
            "🌸 Porque eres una persona increible 🌸",  
            "🌺 Eres simplemente una exelente amiga 🌺",
            "🌼 Eres como esa amiguita que siempre quise cuidar 🌼",
            "🌻 Se te quiere mucho der sigue siendo la persona que eres 🌻",
        ];
        this.currentMessageIndex = 0;
        
        this.init();
    }
    
    init() {
        this.resizeCanvas();
        this.createFlowers();
        this.setupEventListeners();
        this.animate();
        
        // Crear pétalos cayendo
        setInterval(() => this.createPetal(), 200);
    }
           
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }
    
    createFlowers() {
        // No crear flores automáticamente, solo cuando el usuario presione el botón
        this.flowers = [];
    }
    
    createPetal() {
        const petalType = this.petalTypes[this.currentPetalType];
        this.petals.push({
            x: Math.random() * this.canvas.width,
            y: -20,
            size: Math.random() * 8 + 4,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.1,
            fallSpeed: Math.random() * 2 + 1,
            drift: (Math.random() - 0.5) * 0.5,
            life: 1,
            color: petalType.color,
            accent: petalType.accent
        });
    }
    
    drawFlower(flower) {
        const x = flower.x;
        const y = flower.y + Math.sin(flower.sway) * flower.swayAmount;
        const petalType = this.petalTypes[flower.petalType];
        
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(flower.rotation);
        
        // Dibujar según la etapa de crecimiento
        if (flower.growthStage >= 1) {
            // Tallo
            this.ctx.strokeStyle = '#228B22';
            this.ctx.lineWidth = 3;
            this.ctx.beginPath();
            this.ctx.moveTo(0, 0);
            this.ctx.lineTo(0, flower.stemHeight);
            this.ctx.stroke();
            
            // Hojas en el tallo
            if (flower.growthStage >= 2) {
                this.drawLeaves(flower);
            }
            
            // Brote
            if (flower.growthStage >= 3) {
                this.drawBud(flower, petalType);
            }
            
            // Flor completa
            if (flower.growthStage >= 4) {
                this.drawFullFlower(flower, petalType);
            }
        }
        
        this.ctx.restore();
    }
    
    drawLeaves(flower) {
        // Hojas más realistas y atractivas
        const leafPositions = [0.2, 0.4, 0.6, 0.8];
        
        leafPositions.forEach((pos, index) => {
            if (flower.stemHeight * pos > 15) {
                this.ctx.save();
                this.ctx.translate(0, flower.stemHeight * pos);
                this.ctx.rotate(Math.sin(flower.sway * 2 + index) * 0.4);
                
                // Hoja izquierda con gradiente
                this.ctx.fillStyle = `hsl(${120 + Math.sin(flower.sway + index) * 20}, 70%, 50%)`;
                this.ctx.strokeStyle = '#2E8B57';
                this.ctx.lineWidth = 2;
                
                this.ctx.beginPath();
                this.ctx.ellipse(-20, 0, 18, 8, 0, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.stroke();
                
                // Detalle de la hoja izquierda
                this.ctx.strokeStyle = '#228B22';
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                this.ctx.moveTo(-20, 0);
                this.ctx.lineTo(-35, -5);
                this.ctx.moveTo(-20, 0);
                this.ctx.lineTo(-35, 5);
                this.ctx.stroke();
                
                // Hoja derecha
                this.ctx.fillStyle = `hsl(${120 + Math.sin(flower.sway + index + 1) * 20}, 70%, 50%)`;
                this.ctx.strokeStyle = '#2E8B57';
                this.ctx.lineWidth = 2;
                
                this.ctx.beginPath();
                this.ctx.ellipse(20, 0, 18, 8, 0, 0, Math.PI * 2);
                this.ctx.fill();
                this.ctx.stroke();
                
                // Detalle de la hoja derecha
                this.ctx.strokeStyle = '#228B22';
                this.ctx.lineWidth = 1;
                this.ctx.beginPath();
                this.ctx.moveTo(20, 0);
                this.ctx.lineTo(35, -5);
                this.ctx.moveTo(20, 0);
                this.ctx.lineTo(35, 5);
                this.ctx.stroke();
                
                this.ctx.restore();
            }
        });
    }
    
    drawBud(flower, petalType) {
        // Brote más atractivo con gradiente
        const gradient = this.ctx.createRadialGradient(0, -flower.stemHeight, 0, 0, -flower.stemHeight, flower.budSize);
        gradient.addColorStop(0, petalType.color);
        gradient.addColorStop(1, petalType.accent);
        
        this.ctx.fillStyle = gradient;
        this.ctx.strokeStyle = petalType.accent;
        this.ctx.lineWidth = 3;
        
        // Brote cerrado con forma más realista
        this.ctx.beginPath();
        this.ctx.ellipse(0, -flower.stemHeight, flower.budSize, flower.budSize * 0.9, 0, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.stroke();
        
        // Detalles del brote
        this.ctx.fillStyle = petalType.accent;
        this.ctx.beginPath();
        this.ctx.ellipse(0, -flower.stemHeight, flower.budSize * 0.7, flower.budSize * 0.6, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Líneas de detalle en el brote
        this.ctx.strokeStyle = petalType.accent;
        this.ctx.lineWidth = 1;
        for (let i = 0; i < 4; i++) {
            this.ctx.save();
            this.ctx.rotate((i * Math.PI) / 2);
            this.ctx.beginPath();
            this.ctx.moveTo(0, -flower.stemHeight - flower.budSize * 0.3);
            this.ctx.lineTo(0, -flower.stemHeight + flower.budSize * 0.3);
            this.ctx.stroke();
            this.ctx.restore();
        }
    }
    
    drawFullFlower(flower, petalType) {
        // Centro de la flor con gradiente
        const centerGradient = this.ctx.createRadialGradient(0, -flower.stemHeight, 0, 0, -flower.stemHeight, flower.size * 0.25);
        centerGradient.addColorStop(0, '#FFD700');
        centerGradient.addColorStop(0.7, '#FFA500');
        centerGradient.addColorStop(1, '#8B4513');
        
        this.ctx.fillStyle = centerGradient;
        this.ctx.strokeStyle = '#8B4513';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.arc(0, -flower.stemHeight, flower.size * 0.25, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.stroke();
        
        // Detalles del centro
        this.ctx.fillStyle = '#8B4513';
        for (let i = 0; i < 8; i++) {
            this.ctx.save();
            this.ctx.rotate((i * Math.PI) / 4);
            this.ctx.beginPath();
            this.ctx.ellipse(0, -flower.stemHeight, flower.size * 0.1, flower.size * 0.05, 0, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.restore();
        }
        
        // Pétalos con gradiente y sombra
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            this.ctx.save();
            this.ctx.rotate(angle);
            
            // Sombra del pétalo
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
            this.ctx.beginPath();
            this.ctx.ellipse(2, -flower.stemHeight - flower.size * 0.3 + 2, flower.size * 0.18, flower.size * 0.45, 0, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Pétalo principal con gradiente
            const petalGradient = this.ctx.createLinearGradient(0, -flower.stemHeight - flower.size * 0.5, 0, -flower.stemHeight);
            petalGradient.addColorStop(0, petalType.color);
            petalGradient.addColorStop(0.7, petalType.accent);
            petalGradient.addColorStop(1, petalType.color);
            
            this.ctx.fillStyle = petalGradient;
            this.ctx.strokeStyle = petalType.accent;
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.ellipse(0, -flower.stemHeight - flower.size * 0.3, flower.size * 0.18, flower.size * 0.45, 0, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();
            
            // Detalle interno del pétalo
            this.ctx.fillStyle = petalType.accent;
            this.ctx.beginPath();
            this.ctx.ellipse(0, -flower.stemHeight - flower.size * 0.25, flower.size * 0.1, flower.size * 0.3, 0, 0, Math.PI * 2);
            this.ctx.fill();
            
            // Línea central del pétalo
            this.ctx.strokeStyle = petalType.accent;
            this.ctx.lineWidth = 1;
            this.ctx.beginPath();
            this.ctx.moveTo(0, -flower.stemHeight - flower.size * 0.1);
            this.ctx.lineTo(0, -flower.stemHeight - flower.size * 0.5);
            this.ctx.stroke();
            
            this.ctx.restore();
        }
    }
    
    drawPetal(petal) {
        this.ctx.save();
        this.ctx.translate(petal.x, petal.y);
        this.ctx.rotate(petal.rotation);
        this.ctx.globalAlpha = petal.life;
        
        // Pétalo individual
        this.ctx.fillStyle = petal.color;
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, petal.size, petal.size * 0.6, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Detalle del pétalo
        this.ctx.fillStyle = petal.accent;
        this.ctx.beginPath();
        this.ctx.ellipse(0, 0, petal.size * 0.6, petal.size * 0.4, 0, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    updateFlowers() {
        this.flowers.forEach(flower => {
            flower.rotation += flower.rotationSpeed;
            flower.sway += flower.swaySpeed;
            
            // Animación de crecimiento por etapas
            if (flower.isGrowing && flower.growthProgress < 1) {
                flower.growthProgress += 0.008; // Velocidad de crecimiento más lenta
                
                // Etapa 1: Crecimiento del tallo (0-0.3)
                if (flower.growthProgress <= 0.3) {
                    flower.growthStage = 1;
                    flower.stemHeight = (flower.growthProgress / 0.3) * (flower.targetSize * 1.5);
                    flower.y = this.canvas.height - flower.stemHeight;
                }
                // Etapa 2: Aparición de hojas (0.3-0.5)
                else if (flower.growthProgress <= 0.5) {
                    flower.growthStage = 2;
                    flower.stemHeight = flower.targetSize * 1.5;
                    flower.y = this.canvas.height - flower.stemHeight;
                }
                // Etapa 3: Formación del brote (0.5-0.8)
                else if (flower.growthProgress <= 0.8) {
                    flower.growthStage = 3;
                    flower.stemHeight = flower.targetSize * 1.5;
                    flower.y = this.canvas.height - flower.stemHeight;
                    flower.budSize = ((flower.growthProgress - 0.5) / 0.3) * (flower.targetSize * 0.3);
                }
                // Etapa 4: Floración completa (0.8-1.0)
                else {
                    flower.growthStage = 4;
                    flower.stemHeight = flower.targetSize * 1.5;
                    flower.y = this.canvas.height - flower.stemHeight;
                    flower.budSize = flower.targetSize * 0.3;
                    flower.size = ((flower.growthProgress - 0.8) / 0.2) * flower.targetSize;
                }
                
                if (flower.growthProgress >= 1) {
                    flower.isGrowing = false;
                    flower.size = flower.targetSize;
                }
            }
        });
    }
    
    updatePetals() {
        this.petals = this.petals.filter(petal => {
            petal.y += petal.fallSpeed;
            petal.x += petal.drift;
            petal.rotation += petal.rotationSpeed;
            petal.life -= 0.005;
            
            return petal.y < this.canvas.height + 50 && petal.life > 0;
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Dibujar pétalos cayendo
        this.petals.forEach(petal => this.drawPetal(petal));
        
        // Dibujar flores
        this.flowers.forEach(flower => this.drawFlower(flower));
        
        // Actualizar posiciones
        this.updateFlowers();
        this.updatePetals();
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    setupEventListeners() {
        // Redimensionar canvas
        window.addEventListener('resize', () => {
            this.resizeCanvas();
        });
        
        // Cambiar tipo de pétalo y mensaje
        const changePetalBtn = document.getElementById('changePetal');
        const messageEl = document.querySelector('.message');
        
        changePetalBtn.addEventListener('click', () => {
            this.currentPetalType = (this.currentPetalType + 1) % this.petalTypes.length;
            this.currentMessageIndex = (this.currentMessageIndex + 1) % this.messages.length;
            const petalType = this.petalTypes[this.currentPetalType];
            
            // Actualizar todas las flores existentes
            this.flowers.forEach(flower => {
                flower.petalType = this.currentPetalType;
            });
            
            // Cambiar mensaje
            messageEl.textContent = this.messages[this.currentMessageIndex];
            
            // Efecto de transición en el mensaje
            messageEl.style.transform = 'scale(0.8)';
            messageEl.style.opacity = '0.5';
            
            setTimeout(() => {
                messageEl.style.transform = 'scale(1)';
                messageEl.style.opacity = '1';
            }, 200);
            
            // Efecto visual en el botón
            changePetalBtn.style.transform = 'scale(0.9)';
            changePetalBtn.textContent = `🌸 ${petalType.name}`;
            
            setTimeout(() => {
                changePetalBtn.style.transform = 'scale(1)';
                changePetalBtn.textContent = '🌸 Cambiar Pétalo';
            }, 500);
        });
        
        // Crecer nueva flor desde el suelo
        const growFlowerBtn = document.getElementById('growFlower');
        
        growFlowerBtn.addEventListener('click', () => {
            // Limpiar flores existentes para mostrar solo una
            this.flowers = [];
            
            // Crear una sola flor en el centro
            const x = this.canvas.width / 2;
            const targetSize = 40; // Tamaño fijo más grande
            
            this.flowers.push({
                x: x,
                y: this.canvas.height, // Empezar desde el suelo
                targetY: this.canvas.height - targetSize * 2, // Altura objetivo
                size: 0,
                targetSize: targetSize,
                rotation: 0,
                rotationSpeed: 0.01,
                sway: 0,
                swaySpeed: 0.005,
                swayAmount: 15,
                growthProgress: 0,
                isGrowing: true,
                petalType: this.currentPetalType,
                growthStage: 0, // Empezar como semilla
                stemHeight: 0,
                leaves: [],
                budSize: 0
            });
            
            // Efecto visual en el botón
            growFlowerBtn.style.transform = 'scale(0.9)';
            growFlowerBtn.textContent = '🌱 ¡Creciendo!';
            
            setTimeout(() => {
                growFlowerBtn.style.transform = 'scale(1)';
                growFlowerBtn.textContent = '🌱 Crecer Flor';
            }, 4000); // Tiempo más largo para ver la animación completa
        });
        
        // Crear flores al hacer clic
        this.canvas.addEventListener('click', (e) => {
            // Limpiar flores existentes para mostrar solo una
            this.flowers = [];
            
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const targetSize = 40; // Tamaño fijo más grande
            
            this.flowers.push({
                x: x,
                y: this.canvas.height,
                targetY: this.canvas.height - targetSize * 2,
                size: 0,
                targetSize: targetSize,
                rotation: 0,
                rotationSpeed: 0.01,
                sway: 0,
                swaySpeed: 0.005,
                swayAmount: 15,
                growthProgress: 0,
                isGrowing: true,
                petalType: this.currentPetalType,
                growthStage: 0,
                stemHeight: 0,
                leaves: [],
                budSize: 0
            });
        });
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new FlowerAnimation();
});

// Efectos adicionales para el mensaje
document.addEventListener('DOMContentLoaded', () => {
    const message = document.querySelector('.message');
    const subMessage = document.querySelector('.sub-message');
    
    // Efecto de escritura para el mensaje principal
    let messageText = message.textContent;
    message.textContent = '';
    let i = 0;
    
    const typeWriter = () => {
        if (i < messageText.length) {
            message.textContent += messageText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    };
    
    setTimeout(typeWriter, 1000);
    
    // Efecto de aparición para el sub-mensaje
    setTimeout(() => {
        subMessage.style.opacity = '0';
        subMessage.style.transform = 'translateY(20px)';
        subMessage.style.transition = 'all 1s ease';
        
        setTimeout(() => {
            subMessage.style.opacity = '1';
            subMessage.style.transform = 'translateY(0)';
        }, 100);
    }, 2000);
});
