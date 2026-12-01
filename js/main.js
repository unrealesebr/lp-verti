/* ============================================================
   VERTI — interações da landing page

   Número que recebe as solicitações. Não é exibido na página:
   entra apenas no link do WhatsApp montado no envio do formulário.
   Formato: código do país + DDD + número, só dígitos.
   ============================================================ */
const WHATSAPP = '5562984120727';

/* marca que o JS está ativo — libera as animações de entrada */
document.documentElement.classList.add('has-js');

/* botão de WhatsApp do rodapé: o href nasce apontando para o formulário e
   só aqui vira o link direto, para o número não ficar escrito no HTML */
const zapRodape = document.getElementById('footer-whatsapp');
if (zapRodape) zapRodape.href = `https://wa.me/${WHATSAPP}`;

/* ---------- vídeo do hero ---------- */
/* Há duas versões: 16:9 para o desktop e 9:16 para o celular, onde a
   horizontal mostraria só uma faixa central. A fonte entra por JS para
   que apenas a versão da tela em uso seja baixada.
   Quem pede menos movimento no sistema fica só com o poster. */
const heroVideo = document.getElementById('hero-video');
const ehMobile = window.matchMedia('(max-width: 859px)').matches;
const querMovimento = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (ehMobile) heroVideo.poster = heroVideo.dataset.posterMobile;

if (querMovimento) {
  const fonte = document.createElement('source');
  fonte.src = ehMobile ? heroVideo.dataset.srcMobile : heroVideo.dataset.src;
  fonte.type = 'video/mp4';
  heroVideo.appendChild(fonte);
  heroVideo.load();
  /* o atributo autoplay não volta a disparar depois de um load() com a
     fonte injetada — sem este play() o vídeo trava no primeiro frame.
     Se o navegador recusar, fica o poster, que é o mesmo frame. */
  heroVideo.play().catch(() => {});

  /* a aba pode abrir em segundo plano, e aí o navegador recusa o autoplay;
     quando ela vier para a frente, o vídeo começa */
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && heroVideo.paused) {
      heroVideo.play().catch(() => {});
    }
  });
} else {
  heroVideo.removeAttribute('autoplay');
}

/* ---------- menu mobile ---------- */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  burger.classList.toggle('is-open', open);
  burger.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* ---------- esteira de obras ---------- */
/* O HTML tem o conjunto uma vez so. Aqui ele e clonado mais duas vezes e a
   animacao e ligada: o trilho anda -33,333% e a volta cai exatamente sobre
   a copia seguinte, sem vao na emenda. Mudar o numero de copias obriga a
   mudar a porcentagem do keyframe junto. */
const rail = document.getElementById('obras-rail');
const track = document.getElementById('obras-track');

if (rail && track) {
  const set = [...track.children];
  for (let i = 0; i < 2; i++) {
    set.forEach(card => {
      const copia = card.cloneNode(true);
      copia.setAttribute('aria-hidden', 'true');
      track.appendChild(copia);
    });
  }
  rail.classList.add('is-looping');
}

/* ---------- reveal no scroll ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (!entry.isIntersecting) return;
    setTimeout(() => entry.target.classList.add('is-in'), i * 70);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ---------- máscara de telefone ---------- */
const tel = document.getElementById('whatsapp');

tel.addEventListener('input', () => {
  const d = tel.value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) tel.value = d;
  else if (d.length <= 6) tel.value = `(${d.slice(0, 2)}) ${d.slice(2)}`;
  else if (d.length <= 10) tel.value = `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  else tel.value = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
});

/* ---------- barra de atalho do hero ---------- */
const quickbar = document.getElementById('quickbar');
const campoServico = document.getElementById('servico');
const campoDescricao = document.getElementById('descricao');

quickbar.addEventListener('submit', (e) => {
  e.preventDefault();

  const servico = document.getElementById('quick-servico').value;
  const tipo = document.getElementById('quick-tipo').value;
  const prazo = document.getElementById('quick-prazo').value;

  campoServico.value = servico;
  campoDescricao.value = `Imóvel ${tipo.toLowerCase()} · Prazo: ${prazo.toLowerCase()}. `;
  /* mexer no .value por código não dispara evento: a lista customizada
     precisa do aviso para atualizar o que está escrito no gatilho */
  campoServico.dispatchEvent(new Event('change', { bubbles: true }));

  document.getElementById('orcamento').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('nome').focus({ preventScroll: true }), 650);
});

/* ---------- abas de intenção do formulário ---------- */
/* Os campos sao os mesmos nas duas abas; o que muda sao rotulos, exemplos,
   o aviso do fim e a mensagem que vai para o WhatsApp. Cada elemento que
   muda carrega os dois textos em data-orcamento / data-parceiro (ou
   data-ph-* para placeholder), entao aqui so se escolhe qual vale. */
let intencao = 'orcamento';
const abas = [...document.querySelectorAll('.form-tab')];

const trocarIntencao = (nova) => {
  intencao = nova;

  abas.forEach(aba => {
    const ativa = aba.dataset.intencao === nova;
    aba.classList.toggle('is-active', ativa);
    aba.setAttribute('aria-selected', String(ativa));
  });

  document.querySelectorAll('[data-orcamento]').forEach(el => {
    el.textContent = el.dataset[nova];
  });

  document.querySelectorAll('[data-ph-orcamento]').forEach(el => {
    el.placeholder = el.dataset[nova === 'orcamento' ? 'phOrcamento' : 'phParceiro'];
  });

  document.querySelectorAll('[data-so-em]').forEach(el => {
    el.hidden = el.dataset.soEm !== nova;
  });

  /* o select.js lê o <label> uma vez só, na inicialização, para nomear o
     gatilho: sem isto o leitor de tela continuaria anunciando "Serviço
     desejado" na aba de parceiro */
  document.querySelectorAll('#form-orcamento .field').forEach(campo => {
    const tag = campo.querySelector('label');
    const gatilho = campo.querySelector('.sel-gatilho');
    if (tag && gatilho) gatilho.setAttribute('aria-label', tag.textContent.trim());
  });
};

abas.forEach(aba => {
  aba.addEventListener('click', () => trocarIntencao(aba.dataset.intencao));
});

/* os dois atalhos de "parceiro" da pagina abrem o formulario ja na aba certa */
const irParaParceiro = () => {
  trocarIntencao('parceiro');
  document.getElementById('orcamento').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('nome').focus({ preventScroll: true }), 650);
};

document.getElementById('btn-parceiro').addEventListener('click', irParaParceiro);
document.querySelectorAll('a[href="#parceiro"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    irParaParceiro();
  });
});

/* ---------- envio do formulário ---------- */
const form = document.getElementById('form-orcamento');
const feedback = document.getElementById('form-feedback');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const campos = [
    document.getElementById('nome'),
    tel,
    campoServico,
    campoDescricao
  ];

  let valido = true;
  campos.forEach(campo => {
    const vazio = !campo.value.trim();
    campo.closest('.field').classList.toggle('has-error', vazio);
    if (vazio) valido = false;
  });

  const email = document.getElementById('email');
  const emailInvalido = email.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value);
  email.closest('.field').classList.toggle('has-error', emailInvalido);
  if (emailInvalido) valido = false;

  if (!valido) {
    feedback.textContent = 'Confira os campos destacados antes de enviar.';
    feedback.classList.add('is-error');
    /* o select nativo está fora da vista: o foco vai para o gatilho */
    form.querySelector('.has-error input, .has-error .sel-gatilho, .has-error textarea')?.focus();
    return;
  }

  feedback.classList.remove('is-error');
  feedback.textContent = 'Tudo certo — abrindo o WhatsApp da VERTI...';

  const parceiro = intencao === 'parceiro';

  const linhas = [
    parceiro
      ? 'Olá, VERTI! Quero ser parceiro.'
      : 'Olá, VERTI! Quero solicitar um orçamento.',
    '',
    `Nome: ${document.getElementById('nome').value.trim()}`,
    `WhatsApp: ${tel.value.trim()}`,
    email.value.trim() ? `E-mail: ${email.value.trim()}` : null,
    `${parceiro ? 'Especialidade' : 'Serviço'}: ${campoServico.value}`,
    '',
    parceiro ? 'Sobre o meu trabalho:' : 'Sobre o projeto:',
    campoDescricao.value.trim()
  ].filter(Boolean);

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join('\n'))}`;
  window.open(url, '_blank', 'noopener');
});

/* limpa o erro assim que o usuário corrige */
form.querySelectorAll('input, select, textarea').forEach(campo => {
  campo.addEventListener('input', () => campo.closest('.field').classList.remove('has-error'));
});

/* ---------- smooth scroll do botão reveal ---------- */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn-reveal');
  if (btn) {
    const href = btn.getAttribute('href') || btn.dataset.link;
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
          const nameField = document.getElementById('nome');
          if (nameField) nameField.focus({ preventScroll: true });
        }, 650);
      }
    }
  }
});

/* ---------- botão flutuante só depois do hero ---------- */
/* fixo no canto, ele cobria o "Começar" da barra enquanto o hero
   estava na tela; agora entra quando o hero sai de vista */
const flutuante = document.querySelector('.float-cta');
const heroAlvo = document.getElementById('topo') || document.querySelector('.hero');
if (flutuante && heroAlvo) {
  const ajustaFlutuante = () => {
    flutuante.classList.toggle('aparece', window.scrollY > heroAlvo.offsetHeight - 120);
  };
  addEventListener('scroll', ajustaFlutuante, { passive: true });
  addEventListener('resize', ajustaFlutuante);
  ajustaFlutuante();
}

/* ---------- ano do rodapé ---------- */
document.getElementById('ano').textContent = new Date().getFullYear();

/* ---------- efeito typewriter no hero ---------- */
const typewriterEl = document.getElementById('typewriter');
if (typewriterEl) {
  const words = ['complicação', 'preocupação', 'improviso'];
  /* o HTML ja nasce com a primeira palavra escrita, senao a manchete
     aparece como "sem ." no carregamento, ate o efeito comecar. O ciclo
     parte dai, apagando. */
  let wordIndex = 0;
  let charIndex = words[0].length;
  let isDeleting = true;

  const typeSpeed = 80;
  const deleteSpeed = 50;
  const pauseTime = 2000;

  function type() {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      if (charIndex < currentWord.length) {
        typewriterEl.textContent += currentWord.charAt(charIndex);
        charIndex++;
        setTimeout(type, typeSpeed);
      } else {
        isDeleting = true;
        setTimeout(type, pauseTime);
      }
    } else {
      if (charIndex > 0) {
        typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(type, deleteSpeed);
      } else {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, typeSpeed);
      }
    }
  }

  setTimeout(type, pauseTime);
}

/* ============================================================
   O percurso do "Como funciona"

   A linha verde percorre as tres estacoes em laco: enche de cima a baixo,
   segura um instante, apaga e recomeca. As estacoes acendem conforme a
   linha chega em cada uma.

   O laco so roda enquanto a dobra esta na tela — fora dela o rAF e
   desligado, entao a pagina nao gasta quadro com o que ninguem ve.

   Quem pede menos movimento recebe o percurso pronto: linha inteira e as
   tres estacoes acesas, sem laco.
   ============================================================ */
const trilha = document.querySelector('.steps');
if (trilha) {
  const estacoes = [...trilha.querySelectorAll('li')];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // distancias medidas a partir do centro da primeira estacao
  const medir = () => {
    const base = trilha.getBoundingClientRect().top;
    const centro = li => li.querySelector('.step-num').getBoundingClientRect().top - base + 22;
    const centros = estacoes.map(centro);
    return { centros, total: centros[centros.length - 1] - centros[0] };
  };

  let { centros, total } = medir();
  addEventListener('resize', () => { ({ centros, total } = medir()); });

  const desenhar = (andado, opacidade) => {
    trilha.style.setProperty('--avanco', `${andado}px`);
    trilha.style.setProperty('--brilho', opacidade);
    estacoes.forEach((li, i) => {
      li.classList.toggle('is-ativa', andado >= centros[i] - centros[0] - 1);
    });
  };

  if (calmo) {
    desenhar(total, 1);
  } else {
    const ENCHE = 3200, SEGURA = 1100, APAGA = 600, ESPERA = 500;
    const CICLO = ENCHE + SEGURA + APAGA + ESPERA;
    // desaceleracao no fim do trajeto, para a linha chegar e nao bater
    const suave = t => 1 - Math.pow(1 - t, 3);

    let inicio = null, rodando = false, quadro = 0;

    const passo = agora => {
      if (inicio === null) inicio = agora;
      const t = (agora - inicio) % CICLO;

      if (t < ENCHE)                   desenhar(total * suave(t / ENCHE), 1);
      else if (t < ENCHE + SEGURA)     desenhar(total, 1);
      else if (t < ENCHE + SEGURA + APAGA) desenhar(total, 1 - (t - ENCHE - SEGURA) / APAGA);
      else                             desenhar(0, 0);

      quadro = requestAnimationFrame(passo);
    };

    const ligar = () => { if (!rodando) { rodando = true; inicio = null; quadro = requestAnimationFrame(passo); } };
    const desligar = () => { if (rodando) { rodando = false; cancelAnimationFrame(quadro); } };

    new IntersectionObserver(
      ([alvo]) => alvo.isIntersecting ? ligar() : desligar(),
      { threshold: 0.2 }
    ).observe(trilha);
  }
}
