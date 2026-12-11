const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;

const pagina = () => `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Práctica Entrega Continua</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "Segoe UI", system-ui, sans-serif;
      color: #fff;
      background: linear-gradient(135deg, #0f172a, #1e3a8a, #0ea5e9);
      background-size: 300% 300%;
      animation: fondo 12s ease infinite;
    }
    @keyframes fondo {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    .tarjeta {
      width: min(92%, 520px);
      padding: 48px 36px;
      text-align: center;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.25);
      border-radius: 24px;
      backdrop-filter: blur(14px);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
    }
    .ballena {
      font-size: 72px;
      display: inline-block;
      animation: flotar 3s ease-in-out infinite;
    }
    @keyframes flotar {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-14px); }
    }
    h1 { margin: 16px 0 8px; font-size: 2.4rem; }
    .sub { opacity: 0.85; margin-bottom: 28px; }
    .datos { display: grid; gap: 10px; text-align: left; font-size: 0.95rem; }
    .fila {
      display: flex;
      justify-content: space-between;
      padding: 10px 14px;
      background: rgba(0, 0, 0, 0.25);
      border-radius: 12px;
    }
    .fila span:first-child { opacity: 0.7; }
    .fila span:last-child { font-family: Consolas, monospace; }
    .insignia {
      display: inline-block;
      margin-top: 26px;
      padding: 6px 16px;
      font-size: 0.85rem;
      background: #22c55e;
      color: #052e16;
      border-radius: 999px;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="tarjeta">
    <div class="ballena">🐳</div>
    <h1>¡Hola Mundo!</h1>
    <p class="sub">Desplegado con Docker y Docker Hub</p>
    <div class="datos">
      <div class="fila"><span>Proyecto</span><span>Entrega Continua</span></div>
      <div class="fila"><span>Contenedor</span><span>${os.hostname()}</span></div>
      <div class="fila"><span>Node.js</span><span>${process.version}</span></div>
      <div class="fila"><span>Versión</span><span>2.0</span></div>
    </div>
    <span class="insignia">● En ejecución</span>
  </div>
</body>
</html>`;

app.get("/", (req, res) => {
  res.send(pagina());
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
});
