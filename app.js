@import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');

:root {
  --brand:      #6C3EF4;
  --brand-dark: #4F28CC;
  --brand-glow: rgba(108,62,244,0.18);
  --accent:     #F9C846;
  --teal:       #0BBFA8;
  --teal-dark:  #089E8A;
  --red:        #F05252;
  --fundo:      #0E0E1A;
  --surface:    #16162A;
  --surface2:   #1E1E34;
  --borda:      rgba(255,255,255,0.08);
  --texto:      #EEEEF8;
  --subtexto:   #8888AA;
  --radius:     16px;
  --shadow:     0 8px 40px rgba(0,0,0,0.4);
  --tr:         0.22s cubic-bezier(0.4,0,0.2,1);
}

*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }

body {
  background: var(--fundo);
  color: var(--texto);
  font-family: 'DM Sans', sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* ── HEADER ── */
header {
  background: linear-gradient(160deg, #110D2E 0%, #1A0A3C 60%, #0D1A3A 100%);
  padding: 44px 20px 36px;
  text-align: center;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--borda);
}

header::before {
  content: '';
  position: absolute;
  top: -80px; left: 50%;
  transform: translateX(-50%);
  width: 500px; height: 300px;
  background: radial-gradient(ellipse, rgba(108,62,244,0.25) 0%, transparent 70%);
  pointer-events: none;
}

header::after {
  content: '';
  position: absolute;
  bottom: -40px; right: 10%;
  width: 200px; height: 200px;
  background: radial-gradient(ellipse, rgba(249,200,70,0.07) 0%, transparent 70%);
  pointer-events: none;
}

.header-inner { position: relative; z-index: 1; }

header h1 {
  font-family: 'Syne', sans-serif;
  font-size: 3.2rem;
  font-weight: 800;
  letter-spacing: -2px;
  line-height: 1;
  color: #fff;
}

header h1 .real { color: #fff; }
header h1 .cost {
  color: var(--accent);
  text-shadow: 0 0 30px rgba(249,200,70,0.5);
}

header p {
  margin-top: 10px;
  font-size: 0.98rem;
  color: var(--subtexto);
  font-weight: 400;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 16px;
  background: rgba(11,191,168,0.12);
  border: 1px solid rgba(11,191,168,0.3);
  border-radius: 20px;
  padding: 5px 16px;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.5px;
  color: var(--teal);
}

.badge-dot {
  width: 7px; height: 7px;
  background: var(--teal);
  border-radius: 50%;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,100% { opacity:1; transform:scale(1); }
  50%      { opacity:0.5; transform:scale(0.8); }
}

/* ── NAV ── */
nav {
  display: flex;
  justify-content: center;
  background: var(--surface);
  border-bottom: 1px solid var(--borda);
}

nav button {
  flex: 1;
  max-width: 300px;
  padding: 18px 10px;
  border: none;
  background: transparent;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  color: var(--subtexto);
  position: relative;
  font-family: 'DM Sans', sans-serif;
  text-align: center;
}

nav button span {
  display: inline-block;
  transition: transform var(--tr);
}

nav button:hover span { transform: translateY(-3px); }

nav button::after {
  content: '';
  position: absolute;
  bottom: 0; left: 50%;
  transform: translateX(-50%) scaleX(0);
  width: 50%; height: 2px;
  background: linear-gradient(90deg, var(--brand), var(--teal));
  border-radius: 2px 2px 0 0;
  transition: transform var(--tr);
}

nav button.active { color: #fff; }
nav button.active::after { transform: translateX(-50%) scaleX(1); }
nav button:hover:not(.active) { color: #ccc; background: transparent; }

/* ── MAIN ── */
main {
  max-width: 680px;
  margin: 36px auto 20px;
  padding: 0 18px;
  flex: 1;
}

/* ── CARD ── */
.card {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 32px 28px;
  box-shadow: var(--shadow);
  border: 1px solid var(--borda);
  display: none;
  animation: fadeIn 0.28s ease-out;
}

@keyframes fadeIn {
  from { opacity:0; transform:translateY(12px); }
  to   { opacity:1; transform:translateY(0); }
}

.card.visible { display: block; }

.card-header {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--borda);
}

.card-icon:empty { display: none; }

.card h2 {
  font-family: 'Syne', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
}

/* ── FORM ── */
.form-group { margin-top: 18px; }

label {
  display: block;
  margin-bottom: 7px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--subtexto);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

input, select {
  width: 100%;
  padding: 12px 14px;
  border: 1.5px solid var(--borda);
  border-radius: 10px;
  font-size: 1rem;
  color: var(--texto);
  background: var(--surface2);
  transition: border-color var(--tr), box-shadow var(--tr);
  outline: none;
  font-family: 'DM Sans', sans-serif;
}

input:focus, select:focus {
  border-color: var(--brand);
  box-shadow: 0 0 0 3px var(--brand-glow);
  background: var(--surface2);
}

select option { background: var(--surface2); }

/* ── GRID CÂMBIO ── */
.cambio-grid {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 10px;
  align-items: end;
}

.swap-btn {
  width: 42px; height: 46px;
  background: var(--surface2);
  border: 1.5px solid var(--borda);
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  color: var(--subtexto);
  transition: var(--tr);
  padding: 0;
}

.swap-btn:hover {
  background: var(--brand);
  color: #fff;
  border-color: var(--brand);
  box-shadow: 0 4px 14px var(--brand-glow);
}

/* ── BOTÃO AÇÃO ── */
button.acao {
  margin-top: 24px;
  width: 100%;
  padding: 14px;
  background: linear-gradient(135deg, var(--brand) 0%, var(--brand-dark) 100%);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.02em;
  transition: var(--tr);
  box-shadow: 0 4px 18px var(--brand-glow);
  font-family: 'DM Sans', sans-serif;
}

button.acao:hover {
  filter: brightness(1.12);
  transform: translateY(-2px);
  box-shadow: 0 6px 24px var(--brand-glow);
}

button.acao:active { transform: translateY(0); }

/* ── RESULTADO ── */
.resultado {
  margin-top: 22px;
  padding: 0;
  border-radius: 12px;
  background: var(--surface2);
  border: 1px solid var(--borda);
  overflow: hidden;
  display: none;
}

.resultado.visible { display: block; }

.resultado.erro {
  border-color: rgba(240,82,82,0.4);
  background: rgba(240,82,82,0.07);
}

.resultado-titulo {
  padding: 12px 18px;
  background: rgba(108,62,244,0.12);
  border-bottom: 1px solid var(--borda);
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--brand);
}

.resultado-linha {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 18px;
  border-bottom: 1px solid var(--borda);
  font-size: 0.95rem;
}

.resultado-linha:last-child { border-bottom: none; }

.resultado-linha .label-res { color: var(--subtexto); font-size: 0.88rem; }
.resultado-linha .valor-res { font-weight: 700; color: #fff; font-size: 1.05rem; }
.resultado-linha .valor-res.vermelho { color: var(--red); }
.resultado-linha .valor-res.verde { color: var(--teal); }

/* Destaque câmbio */
.resultado-destaque {
  text-align: center;
  padding: 22px 18px 16px;
}

.resultado-destaque .valor-grande {
  font-family: 'Syne', sans-serif;
  font-size: 2.2rem;
  font-weight: 800;
  color: var(--teal);
  line-height: 1;
}

.resultado-destaque .taxa-info {
  font-size: 0.83rem;
  color: var(--subtexto);
  margin-top: 8px;
}

/* Faixas IR */
.faixas-ir {
  padding: 12px 18px 16px;
}

.faixas-ir .faixa-titulo {
  font-size: 0.78rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--subtexto);
  margin-bottom: 10px;
}

.faixa-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 7px;
  font-size: 0.82rem;
}

.faixa-bar .faixa-label { color: var(--subtexto); width: 120px; flex-shrink: 0; font-size: 0.78rem; }
.faixa-bar .bar-track {
  flex: 1; height: 7px;
  background: rgba(255,255,255,0.07);
  border-radius: 4px; overflow: hidden;
}
.faixa-bar .bar-fill {
  height: 100%; border-radius: 4px;
  background: linear-gradient(90deg, var(--brand), var(--teal));
  transition: width 0.6s ease;
}
.faixa-bar .faixa-valor { color: #fff; font-weight: 600; width: 80px; text-align: right; font-size: 0.82rem; }

/* Loading */
.loading-dots {
  display: inline-flex; gap: 5px; align-items: center;
}
.loading-dots span {
  width: 7px; height: 7px;
  background: var(--teal);
  border-radius: 50%;
  animation: bounce 1s infinite;
}
.loading-dots span:nth-child(2) { animation-delay: 0.15s; }
.loading-dots span:nth-child(3) { animation-delay: 0.30s; }
@keyframes bounce {
  0%,100% { transform:translateY(0); opacity:0.4; }
  50%      { transform:translateY(-5px); opacity:1; }
}

/* ── AVISO ── */
.aviso {
  font-size: 0.78rem;
  color: var(--subtexto);
  margin-top: 14px;
  line-height: 1.5;
  display: flex;
  gap: 6px;
  opacity: 0.7;
}

/* ── FOOTER ── */
footer {
  text-align: center;
  padding: 20px;
  color: var(--subtexto);
  font-size: 0.82rem;
  border-top: 1px solid var(--borda);
  margin-top: 20px;
}
footer a { color: var(--brand); text-decoration: none; }
footer a:hover { text-decoration: underline; }

/* ── RESPONSIVE ── */
@media (max-width: 520px) {
  header h1 { font-size: 2.4rem; }
  .card { padding: 22px 16px; }
  .cambio-grid { grid-template-columns: 1fr; }
  .swap-btn { width: 100%; height: 40px; }
}
