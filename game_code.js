// Nova2d JS Game Engine - Test code demonstrating the capabilities of Nova2d

class InputHandler {
    constructor() {
        this.keys = {};
        window.addEventListener('keydown', (e) => this.keys[e.code] = true);
        window.addEventListener('keyup', (e) => this.keys[e.code] = false);
    }

    isPressed(keyCode) {
        return !!this.keys[keyCode];
    }
}

class Sprite {
    constructor(x, y, width, height, color) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}

class Nova2d {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.input = new InputHandler();
        
        this.resizeCanvas();
        window.addEventListener('resize', () => this.resizeCanvas());

        this.player = new Sprite(this.canvas.width / 2 - 25, this.canvas.height / 2 - 25, 50, 50, '#00ffcc'); 
        this.playerSpeed = 6;

        this.gameLoop = this.gameLoop.bind(this);
        requestAnimationFrame(this.gameLoop);
    }

    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    gameLoop() {
        this.update(); 
        this.render(); 
        requestAnimationFrame(this.gameLoop); 
    }

    update() {
        if (this.input.isPressed('ArrowUp') || this.input.isPressed('KeyW')) this.player.y -= this.playerSpeed;
        if (this.input.isPressed('ArrowDown') || this.input.isPressed('KeyS')) this.player.y += this.playerSpeed;
        if (this.input.isPressed('ArrowLeft') || this.input.isPressed('KeyA')) this.player.x -= this.playerSpeed;
        if (this.input.isPressed('ArrowRight') || this.input.isPressed('KeyD')) this.player.x += this.playerSpeed;

        if (this.player.x < 0) this.player.x = 0;
        if (this.player.y < 0) this.player.y = 0;
        if (this.player.x > this.canvas.width - this.player.width) this.player.x = this.canvas.width - this.player.width;
        if (this.player.y > this.canvas.height - this.player.height) this.player.y = this.canvas.height - this.player.height;
    }

    render() {
        this.ctx.fillStyle = '#2b1d11';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.font = 'bold 48px sans-serif';
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'; 
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('Hello, Nova2d-JS!', this.canvas.width / 2, this.canvas.height / 2);

        this.player.draw(this.ctx);
    }
}

const engine = new Nova2d('nova2d-canvas');
