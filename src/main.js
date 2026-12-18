import './style.css'
import { Application, Graphics } from 'pixi.js'

const buscar = seletor => {
  const elemento = document.querySelector(seletor)
  if (!elemento) throw new Error(`Elemento obrigatório não encontrado: ${seletor}`)
  return elemento
}

const META_INICIAL = 100
const AUMENTO_META_PERCENTUAL = 20
const ENERGIA_POR_ACAO = 10
const BONUS_POR_UPGRADE = 5
const CUSTO_UPGRADE = 500
const MARCO_INICIAL_UPGRADE = 1000
const INTERVALO_MARCO_UPGRADE = 500
const CORES_CONFETE = [0xf6c85f, 0x75dec2, 0xf16f6f, 0x7ca9f7, 0xc17cf6, 0xff8c5a]
let energia = 0
let meta = META_INICIAL
let progressoMeta = 0
let upgradesComprados = 0
let proximoMarcoUpgrade = MARCO_INICIAL_UPGRADE
let metaAtingida = false
let upgradeComprado = false
let progressoVisual = 0
let progressoAlvo = 0
let progressoDesenhado = -1
let corDesenhada = -1
const movimentoReduzido = window.matchMedia('(prefers-reduced-motion: reduce)')

const valorEnergia = buscar('#energia')
const valorMeta = buscar('#meta')
const progresso = buscar('#progresso')
const status = buscar('#status')
const botaoGerar = buscar('#gerar')
const botaoUpgrade = buscar('#upgrade')
const botaoReiniciar = buscar('#reiniciar')
const atalhos = buscar('#atalhos')
const areaCena = buscar('#cena')
const camadaConfete = buscar('#confetti-layer')
const celebracao = buscar('#celebracao')
let temporizadorCelebracao

const cena = new Application()

await cena.init({ width: 760, height: 176, background: '#102439', antialias: true })

const quadro = new Graphics()
  .roundRect(0, 0, 760, 176, 24)
  .fill(0x142b40)
  .stroke({ width: 2, color: 0x31516a })
  .circle(88, 88, 42)
  .fill(0x1d4254)
  .circle(88, 88, 28)
  .stroke({ width: 5, color: 0x75dec2 })
  .roundRect(160, 58, 530, 60, 14)
  .fill(0x203e55)
  .roundRect(174, 72, 502, 32, 8)
  .fill(0x102439)
const carga = new Graphics()
cena.stage.addChild(quadro, carga)
cena.canvas.setAttribute('aria-hidden', 'true')
areaCena.append(cena.canvas)

function desenharProgresso() {
  const cor = metaAtingida ? 0xf6c85f : 0x75dec2
  if (Math.abs(progressoVisual - progressoDesenhado) < 0.0001 && cor === corDesenhada) return

  carga.clear()
  if (progressoVisual > 0) {
    carga
      .roundRect(174, 72, 502 * progressoVisual, 32, 8)
      .fill(cor)
  }
  progressoDesenhado = progressoVisual
  corDesenhada = cor
}

function atualizarAnimacoes(ticker) {
  const delta = Math.min(ticker.deltaTime, 3)
  const diferenca = progressoAlvo - progressoVisual
  if (Math.abs(diferenca) < 0.001) {
    progressoVisual = progressoAlvo
  } else {
    progressoVisual += diferenca * (1 - Math.pow(0.82, delta))
  }
  desenharProgresso()
}

function soltarConfete() {
  const limitesCena = areaCena.getBoundingClientRect()
  const origemX = limitesCena.left + limitesCena.width * (88 / 760)
  const origemY = limitesCena.top + limitesCena.height * (88 / 176)

  for (let indice = 0; indice < 56; indice += 1) {
    const angulo = Math.random() * Math.PI * 2
    const impulso = 45 + Math.random() * 135
    const x = origemX + (Math.random() - 0.5) * 16
    const y = origemY + (Math.random() - 0.5) * 16
    const explosaoX = Math.cos(angulo) * impulso
    const explosaoY = Math.sin(angulo) * impulso
    const rotacao = (Math.random() - 0.5) * 1440
    const duracao = 0.55 + Math.random() * 0.25
    const particula = document.createElement('span')
    const cor = CORES_CONFETE[Math.floor(Math.random() * CORES_CONFETE.length)]

    particula.className = `confetti-particle${Math.random() < 0.25 ? ' is-round' : ''}`
    particula.style.left = `${x}px`
    particula.style.top = `${y}px`
    particula.style.backgroundColor = `#${cor.toString(16).padStart(6, '0')}`
    particula.style.setProperty('--explosion-x', `${explosaoX}px`)
    particula.style.setProperty('--explosion-y', `${explosaoY}px`)
    particula.style.setProperty('--rotation-mid', `${rotacao * 0.45}deg`)
    particula.style.setProperty('--rotation', `${rotacao}deg`)
    particula.style.setProperty('--duration', `${duracao}s`)
    particula.addEventListener('animationend', () => particula.remove(), { once: true })
    camadaConfete.append(particula)
  }
}

function celebrarMeta() {
  celebracao.hidden = false
  window.clearTimeout(temporizadorCelebracao)
  temporizadorCelebracao = window.setTimeout(() => {
    celebracao.hidden = true
  }, 2400)
  if (movimentoReduzido.matches) return

  soltarConfete()
  areaCena.classList.remove('goal-shake')
  void areaCena.offsetWidth
  areaCena.classList.add('goal-shake')
}

cena.ticker.add(atualizarAnimacoes)

function atualizarInterface() {
  const progressoAtual = Math.min(progressoMeta, meta)
  valorEnergia.textContent = String(energia)
  valorMeta.textContent = `${meta} bits`
  progresso.max = meta
  progresso.value = progressoAtual
  progressoAlvo = progressoAtual / meta
  if (movimentoReduzido.matches) progressoVisual = progressoAlvo
  progresso.setAttribute('aria-valuetext', `${progressoMeta} de ${meta} bits`)
  botaoUpgrade.hidden = energia < proximoMarcoUpgrade
  botaoUpgrade.disabled = energia < CUSTO_UPGRADE
  atalhos.textContent = `Cada clique gera ${ENERGIA_POR_ACAO + upgradesComprados * BONUS_POR_UPGRADE} bits · Enter / Espaço também funcionam · Próximo upgrade aos ${proximoMarcoUpgrade} bits`

  const mensagens = []
  if (metaAtingida) {
    mensagens.push(`Meta alcançada! A nova meta é ${meta} bits.`)
    celebrarMeta()
  }
  if (upgradeComprado) {
    mensagens.push(`Upgrade comprado! Cada clique agora gera ${ENERGIA_POR_ACAO + upgradesComprados * BONUS_POR_UPGRADE} bits.`)
  }
  status.textContent = mensagens.length
    ? mensagens.join(' ')
    : 'Clique no núcleo ou pressione Enter ou Espaço para gerar energia.'
}

function gerarEnergia() {
  metaAtingida = false
  upgradeComprado = false
  const energiaGerada = ENERGIA_POR_ACAO + upgradesComprados * BONUS_POR_UPGRADE
  energia += energiaGerada
  progressoMeta += energiaGerada
  if (progressoMeta >= meta) {
    progressoMeta = 0
    meta = Math.ceil(meta * (1 + AUMENTO_META_PERCENTUAL / 100))
    metaAtingida = true
  }
  atualizarInterface()
}

function comprarUpgrade() {
  if (energia < proximoMarcoUpgrade || energia < CUSTO_UPGRADE) return

  energia -= CUSTO_UPGRADE
  upgradesComprados += 1
  proximoMarcoUpgrade += INTERVALO_MARCO_UPGRADE
  metaAtingida = false
  upgradeComprado = true
  atualizarInterface()
}

function reiniciarJogo() {
  window.clearTimeout(temporizadorCelebracao)
  celebracao.hidden = true
  energia = 0
  meta = META_INICIAL
  progressoMeta = 0
  upgradesComprados = 0
  proximoMarcoUpgrade = MARCO_INICIAL_UPGRADE
  metaAtingida = false
  upgradeComprado = false
  atualizarInterface()
}

botaoGerar.addEventListener('click', gerarEnergia)
botaoUpgrade.addEventListener('click', comprarUpgrade)
botaoReiniciar.addEventListener('click', reiniciarJogo)

document.addEventListener('keydown', evento => {
  if (evento.repeat || (evento.key !== 'Enter' && evento.code !== 'Space')) return

  const alvo = evento.target
  if (alvo instanceof HTMLElement && alvo.closest('button, input, select, textarea, a, [contenteditable="true"]')) return

  evento.preventDefault()
  gerarEnergia()
})

atualizarInterface()
