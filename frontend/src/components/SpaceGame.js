import React, { useEffect, useRef, useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

const SpaceGame = () => {
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('ready'); // ready, playing, gameOver
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const gameRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Game objects
    let player = {
      x: width / 2 - 25,
      y: height - 80,
      width: 50,
      height: 50,
      speed: 7,
      dx: 0
    };

    let bullets = [];
    let enemies = [];
    let enemyBullets = [];
    let particles = [];
    let currentScore = 0;
    let enemySpawnTimer = 0;
    let enemyShootTimer = 0;

    // Keyboard state
    const keys = {};

    const handleKeyDown = (e) => {
      keys[e.key] = true;
      if (e.key === ' ' && gameState === 'playing') {
        e.preventDefault();
        shootBullet();
      }
    };

    const handleKeyUp = (e) => {
      keys[e.key] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    // Draw player (spaceship)
    const drawPlayer = () => {
      ctx.fillStyle = '#06b6d4';
      ctx.beginPath();
      ctx.moveTo(player.x + player.width / 2, player.y);
      ctx.lineTo(player.x, player.y + player.height);
      ctx.lineTo(player.x + player.width, player.y + player.height);
      ctx.closePath();
      ctx.fill();

      // Engine glow
      ctx.fillStyle = '#fbbf24';
      ctx.fillRect(player.x + player.width / 2 - 5, player.y + player.height, 10, 10);
    };

    // Draw enemy
    const drawEnemy = (enemy) => {
      ctx.fillStyle = enemy.hit ? '#ef4444' : '#f43f5e';
      ctx.beginPath();
      ctx.moveTo(enemy.x + enemy.width / 2, enemy.y + enemy.height);
      ctx.lineTo(enemy.x, enemy.y);
      ctx.lineTo(enemy.x + enemy.width, enemy.y);
      ctx.closePath();
      ctx.fill();
    };

    // Draw bullet
    const drawBullet = (bullet) => {
      ctx.fillStyle = bullet.fromPlayer ? '#06b6d4' : '#f43f5e';
      ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
      
      // Bullet glow
      ctx.shadowBlur = 10;
      ctx.shadowColor = bullet.fromPlayer ? '#06b6d4' : '#f43f5e';
      ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
      ctx.shadowBlur = 0;
    };

    // Draw particle
    const drawParticle = (particle) => {
      ctx.fillStyle = `rgba(${particle.color}, ${particle.alpha})`;
      ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
    };

    // Create explosion particles
    const createExplosion = (x, y, color) => {
      for (let i = 0; i < 15; i++) {
        particles.push({
          x: x,
          y: y,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          size: Math.random() * 4 + 2,
          alpha: 1,
          color: color || '6, 182, 212'
        });
      }
    };

    // Shoot bullet
    const shootBullet = () => {
      bullets.push({
        x: player.x + player.width / 2 - 2,
        y: player.y,
        width: 4,
        height: 15,
        speed: 8,
        fromPlayer: true
      });
    };

    // Enemy shoots
    const enemyShoot = (enemy) => {
      enemyBullets.push({
        x: enemy.x + enemy.width / 2 - 2,
        y: enemy.y + enemy.height,
        width: 4,
        height: 12,
        speed: 5,
        fromPlayer: false
      });
    };

    // Spawn enemy
    const spawnEnemy = () => {
      enemies.push({
        x: Math.random() * (width - 40),
        y: -40,
        width: 40,
        height: 40,
        speed: 2 + Math.random() * 2,
        hit: false
      });
    };

    // Update player
    const updatePlayer = () => {
      if (keys['ArrowLeft'] || keys['a'] || keys['A']) {
        player.x -= player.speed;
      }
      if (keys['ArrowRight'] || keys['d'] || keys['D']) {
        player.x += player.speed;
      }

      // Boundaries
      if (player.x < 0) player.x = 0;
      if (player.x + player.width > width) player.x = width - player.width;
    };

    // Update bullets
    const updateBullets = () => {
      bullets = bullets.filter(bullet => {
        bullet.y -= bullet.speed;
        return bullet.y > -bullet.height;
      });

      enemyBullets = enemyBullets.filter(bullet => {
        bullet.y += bullet.speed;
        return bullet.y < height;
      });
    };

    // Update enemies
    const updateEnemies = () => {
      enemies = enemies.filter(enemy => {
        enemy.y += enemy.speed;
        return enemy.y < height + 50;
      });
    };

    // Update particles
    const updateParticles = () => {
      particles = particles.filter(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.alpha -= 0.02;
        return particle.alpha > 0;
      });
    };

    // Check collisions
    const checkCollisions = () => {
      // Player bullets hit enemies
      bullets.forEach((bullet, bIndex) => {
        enemies.forEach((enemy, eIndex) => {
          if (
            bullet.x < enemy.x + enemy.width &&
            bullet.x + bullet.width > enemy.x &&
            bullet.y < enemy.y + enemy.height &&
            bullet.y + bullet.height > enemy.y
          ) {
            bullets.splice(bIndex, 1);
            enemies.splice(eIndex, 1);
            createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '244, 63, 94');
            currentScore += 10;
            setScore(currentScore);
          }
        });
      });

      // Enemy bullets hit player
      enemyBullets.forEach((bullet, bIndex) => {
        if (
          bullet.x < player.x + player.width &&
          bullet.x + bullet.width > player.x &&
          bullet.y < player.y + player.height &&
          bullet.y + bullet.height > player.y
        ) {
          gameOver();
        }
      });

      // Enemies hit player
      enemies.forEach(enemy => {
        if (
          enemy.x < player.x + player.width &&
          enemy.x + enemy.width > player.x &&
          enemy.y < player.y + player.height &&
          enemy.y + enemy.height > player.y
        ) {
          gameOver();
        }
      });
    };

    const gameOver = () => {
      setGameState('gameOver');
      if (currentScore > highScore) {
        setHighScore(currentScore);
      }
      createExplosion(player.x + player.width / 2, player.y + player.height / 2, '6, 182, 212');
    };

    // Game loop
    const gameLoop = () => {
      if (gameState !== 'playing') return;

      // Clear canvas
      ctx.fillStyle = '#0a0a0b';
      ctx.fillRect(0, 0, width, height);

      // Draw stars background
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      for (let i = 0; i < 50; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        ctx.fillRect(x, y, 1, 1);
      }

      // Update
      updatePlayer();
      updateBullets();
      updateEnemies();
      updateParticles();
      checkCollisions();

      // Spawn enemies
      enemySpawnTimer++;
      if (enemySpawnTimer > 60) {
        spawnEnemy();
        enemySpawnTimer = 0;
      }

      // Enemy shooting
      enemyShootTimer++;
      if (enemyShootTimer > 90 && enemies.length > 0) {
        const randomEnemy = enemies[Math.floor(Math.random() * enemies.length)];
        enemyShoot(randomEnemy);
        enemyShootTimer = 0;
      }

      // Draw
      particles.forEach(drawParticle);
      bullets.forEach(drawBullet);
      enemyBullets.forEach(drawBullet);
      enemies.forEach(drawEnemy);
      drawPlayer();

      // Draw score
      ctx.fillStyle = '#06b6d4';
      ctx.font = '20px Inter, sans-serif';
      ctx.fillText(`Score: ${currentScore}`, 10, 30);

      gameRef.current = requestAnimationFrame(gameLoop);
    };

    if (gameState === 'playing') {
      gameLoop();
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      if (gameRef.current) {
        cancelAnimationFrame(gameRef.current);
      }
    };
  }, [gameState, highScore]);

  const startGame = () => {
    setScore(0);
    setGameState('playing');
  };

  const resetGame = () => {
    setScore(0);
    setGameState('ready');
  };

  return (
    <div className="flex flex-col items-center">
      <Card className="bg-[#1a1c1b] border-gray-800 max-w-3xl w-full">
        <CardContent className="p-3 sm:p-6">
          <div className="relative">
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              className="block border-2 border-cyan-500/30 rounded-lg w-full max-w-full h-auto"
              style={{ maxHeight: '600px' }}
            />
            
            {gameState === 'ready' && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg">
                <div className="text-center p-2 space-y-2 sm:space-y-6">
                  <h3 className="text-xl sm:text-4xl font-bold text-cyan-400">Space Shooter</h3>
                  <div className="text-xs sm:text-base text-gray-300 space-y-1 sm:space-y-2">
                    <p>Usa ← → para moverte</p>
                    <p>Presiona ESPACIO para disparar</p>
                  </div>
                  {highScore > 0 && (
                    <p className="text-yellow-400 text-xl">High Score: {highScore}</p>
                  )}
                  <Button onClick={startGame} className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
                    Iniciar Juego
                  </Button>
                </div>
              </div>
            )}

            {gameState === 'gameOver' && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/80 rounded-lg">
                <div className="text-center p-2 space-y-2 sm:space-y-6">
                  <h3 className="text-xl sm:text-4xl font-bold text-red-500">Game Over</h3>
                  <p className="text-lg sm:text-2xl text-cyan-400">Score: {score}</p>
                  {score === highScore && score > 0 && (
                    <p className="text-yellow-400 text-xl">¡Nuevo High Score!</p>
                  )}
                  {highScore > 0 && score !== highScore && (
                    <p className="text-gray-400">High Score: {highScore}</p>
                  )}
                  <div className="flex flex-wrap gap-2 sm:gap-4 justify-center">
                    <Button onClick={startGame} className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold">
                      Jugar de Nuevo
                    </Button>
                    <Button onClick={resetGame} variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10">
                      Menú Principal
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 justify-between items-center text-sm text-gray-400">
            <div>Puntuación Actual: <span className="text-cyan-400 font-semibold">{score}</span></div>
            <div>High Score: <span className="text-yellow-400 font-semibold">{highScore}</span></div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SpaceGame;
