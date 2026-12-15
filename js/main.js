/**
 * Grupo Propenza - Growth Map
 * Core Scripts: Modal, Variantes A/B/C/D, UTMs, Rastreamento e Formulário
 */

(function () {
  'use strict';

  // =========================================================================
  // 1. CONFIGURAÇÃO DAS 4 VARIANTES (A, B, C, D)
  // =========================================================================
  const VARIANTS = {
    A: {
      eyebrow: 'Growth Map | Grupo Propenza',
      headline: 'Você investe em marketing todo mês. <span class="font-gold-gradient">Sabe dizer exatamente o que volta?</span>',
      subheadline: 'O Growth Map é um estudo de mercado e de tráfego feito só para a sua empresa. Cruzamos os seus dados internos com tudo o que existe de informação externa e entregamos um diagnóstico claro: onde você está, o que funciona, o que está drenando verba e para onde direcionar o próximo real investido.',
      microcopy: 'Investimento de R$ 997. Antes, avaliamos se o Growth Map faz sentido para o seu momento.',
      roadmapTitle: 'Roadmap priorizado',
      ctaHeadline: 'Primeiro o mapa. <span class="font-gold-gradient">Depois a rota.</span>'
    },
    B: {
      eyebrow: 'Growth Map | Grupo Propenza',
      headline: 'Quanto investir em marketing e em quais canais? <span class="font-gold-gradient">Pare de decidir no achismo.</span>',
      subheadline: 'Antes de aumentar verba, trocar de canal ou contratar mais gente, você precisa de um mapa. O Growth Map analisa o seu mercado, os seus concorrentes e a sua operação e entrega um plano com a ordem certa: o que investir, onde investir e o que corrigir primeiro.',
      microcopy: 'Investimento de R$ 997. Antes, avaliamos se o Growth Map faz sentido para o seu momento.',
      roadmapTitle: 'Roadmap priorizado',
      ctaHeadline: 'Primeiro o mapa. <span class="font-gold-gradient">Depois a rota.</span>'
    },
    C: {
      eyebrow: 'Growth Map | Grupo Propenza',
      headline: 'Seu marketing está sendo bem feito? <span class="font-gold-gradient">Descubra com uma análise independente.</span>',
      subheadline: 'Quase ninguém audita o trabalho de marketing de forma organizada, e quem entrega raramente é quem avalia. O Growth Map é uma segunda opinião estratégica: analisamos o que a sua agência ou equipe entrega, os seus números e o seu mercado, e mostramos o que está certo, o que está fraco e o que falta.',
      microcopy: 'Investimento de R$ 997. Serve para quem tem agência, equipe interna ou gestor avulso.',
      roadmapTitle: 'Roadmap priorizado',
      ctaHeadline: 'Primeiro o mapa. <span class="font-gold-gradient">Depois a rota.</span>'
    },
    D: {
      eyebrow: 'Growth Map 2027 | Grupo Propenza',
      headline: 'Entenda de uma vez o que fazer com o seu marketing para <span class="font-gold-gradient">vender no digital em 2027.</span>',
      subheadline: 'O Growth Map analisa o seu marketing, os seus canais de aquisição e a sua performance, e entrega o plano para você entrar em 2027 com captação de leads estruturada. Você descobre onde está hoje, o que manter, o que cortar e onde investir primeiro.',
      microcopy: 'Investimento de R$ 997. Antes, avaliamos se o Growth Map faz sentido para o seu momento.',
      roadmapTitle: 'Plano de marketing e captação para 2027',
      ctaHeadline: 'Em 2027, venda no digital com um plano, <span class="font-gold-gradient">não com tentativa e erro.</span>'
    },
    E: {
      eyebrow: 'Growth Map 2027 | Grupo Propenza',
      headline: 'Seu planejamento para vender mais em 2027, <span class="font-gold-gradient">pronto em 7 dias úteis.</span>',
      subheadline: 'O Growth Map é um estudo feito só para a sua empresa. Ele cruza os seus dados de marketing e vendas com os do mercado e entrega o plano do que fazer em 2027: quanto investir, em quais canais e o que priorizar primeiro.',
      microcopy: 'Investimento de R$ 997. Antes, avaliamos se o Growth Map faz sentido para o seu momento.',
      ctaButton: 'Quero planejar 2027 com o Growth Map',
      roadmapTitle: 'Plano de marketing e captação para 2027',
      ctaHeadline: 'Em 2027, venda no digital com um plano, <span class="font-gold-gradient">não com tentativa e erro.</span>'
    }
  };

  // Elementos do DOM a atualizar
  const heroEyebrow = document.getElementById('hero-eyebrow');
  const heroHeadline = document.getElementById('hero-headline');
  const heroSubheadline = document.getElementById('hero-subheadline');
  const heroMicrocopy = document.getElementById('hero-microcopy');
  const heroCta = document.getElementById('hero-cta');
  const DEFAULT_CTA = 'Quero me candidatar ao Growth Map';
  const roadmapDeliverableTitle = document.getElementById('roadmap-deliverable-title');
  const ctaHeadline = document.getElementById('cta-headline');
  const hiddenVarianteField = document.getElementById('field-variante');
  const variantButtons = document.querySelectorAll('.variant-btn');

  function applyVariant(vKey) {
    const key = (vKey || 'A').toUpperCase();
    const data = VARIANTS[key] || VARIANTS.A;

    if (heroEyebrow) heroEyebrow.innerHTML = data.eyebrow;
    if (heroHeadline) heroHeadline.innerHTML = data.headline;
    if (heroSubheadline) heroSubheadline.innerHTML = data.subheadline;
    if (heroMicrocopy) heroMicrocopy.innerHTML = data.microcopy;
    if (heroCta) heroCta.textContent = data.ctaButton || DEFAULT_CTA;
    if (roadmapDeliverableTitle) roadmapDeliverableTitle.innerHTML = data.roadmapTitle;
    if (ctaHeadline) ctaHeadline.innerHTML = data.ctaHeadline;

    if (hiddenVarianteField) hiddenVarianteField.value = key;
    document.body.setAttribute('data-variant', key);

    // Atualiza botões do switcher
    variantButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-v') === key);
    });

    console.log(`[Propenza] Variante ativada: Versão ${key}`);
  }

  // Detecta variante via URL (ex: ?v=b ou ?variante=c)
  const urlParams = new URLSearchParams(window.location.search);
  const detectedVariant = (urlParams.get('v') || urlParams.get('variante') || 'A').toUpperCase();
  applyVariant(detectedVariant);

  // Switcher manual no topo
  variantButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-v');
      applyVariant(v);
      const newUrl = new URL(window.location);
      newUrl.searchParams.set('v', v.toLowerCase());
      window.history.replaceState({}, '', newUrl);
    });
  });

  // =========================================================================
  // 2. UTMs E CAPTURA DE PARÂMETROS OCULTOS
  // =========================================================================
  const utmFields = {
    utm_source: document.getElementById('field-utm-source'),
    utm_medium: document.getElementById('field-utm-medium'),
    utm_campaign: document.getElementById('field-utm-campaign'),
    utm_term: document.getElementById('field-utm-term'),
    utm_content: document.getElementById('field-utm-content')
  };

  for (const [key, field] of Object.entries(utmFields)) {
    if (field && urlParams.has(key)) {
      field.value = urlParams.get(key);
    }
  }

  // =========================================================================
  // 3. COMPORTAMENTO DO MODAL / POP-UP (UM ÚNICO CAMINHO)
  // =========================================================================
  const modal = document.getElementById('candidatura-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDoneBtn = document.getElementById('btn-modal-done');
  const openModalButtons = document.querySelectorAll('.open-modal-btn');
  const modalFormContainer = document.getElementById('modal-form-container');
  const modalSuccessScreen = document.getElementById('modal-success-screen');

  function openModal() {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Foco no primeiro campo
    setTimeout(() => {
      const firstInput = document.getElementById('lead-nome');
      if (firstInput) firstInput.focus();
    }, 150);
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
    
    // Remove hash #candidatura sem scroll
    if (window.location.hash === '#candidatura') {
      window.history.replaceState(null, null, window.location.pathname + window.location.search);
    }
  }

  // Abre ao clicar em qualquer botão de candidatura
  openModalButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  // Fecha pelo botão X ou botão fechar
  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);

  // Fecha clicando no backdrop fora do conteúdo
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Fecha pela tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Regra do Brief: URL com #candidatura abre automaticamente o pop-up
  if (window.location.hash === '#candidatura') {
    openModal();
  }

  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#candidatura') {
      openModal();
    }
  });

  // =========================================================================
  // 4. ENVIO DO FORMULÁRIO, CONDICIONAL E DISPARO DE PIXEL
  // =========================================================================
  const form = document.getElementById('growth-map-form');
  const successQualified = document.getElementById('success-msg-qualified');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Validação do formulário curto (todos obrigatórios)
      const nome = document.getElementById('lead-nome').value.trim();
      const email = document.getElementById('lead-email').value.trim();
      const whatsapp = document.getElementById('lead-whatsapp').value.trim();
      const cargo = document.getElementById('lead-cargo').value.trim();
      const funcionarios = document.getElementById('lead-funcionarios').value;
      const investeEl = form.querySelector('input[name="investe_mkt"]:checked');
      const investe_mkt = investeEl ? investeEl.value : '';

      if (!nome || !email || !whatsapp || !cargo || !funcionarios || !investe_mkt) {
        alert('Por favor, preencha todos os campos.');
        return;
      }

      const payload = {
        nome,
        email,
        whatsapp,
        cargo,
        funcionarios,
        investe_mkt,
        variante: hiddenVarianteField ? hiddenVarianteField.value : 'A',
        utm_source: utmFields.utm_source ? utmFields.utm_source.value : '',
        utm_medium: utmFields.utm_medium ? utmFields.utm_medium.value : '',
        utm_campaign: utmFields.utm_campaign ? utmFields.utm_campaign.value : '',
        utm_term: utmFields.utm_term ? utmFields.utm_term.value : '',
        utm_content: utmFields.utm_content ? utmFields.utm_content.value : '',
        enviado_em: new Date().toISOString()
      };

      console.log('[Propenza] Candidatura enviada com sucesso:', payload);

      // Disparo de Evento de Conversão para os Pixels de Mídia (Meta / Google)
      try {
        if (typeof window.fbq === 'function') {
          window.fbq('track', 'Lead', {
            content_name: 'Growth Map Candidatura',
            variant: payload.variante,
            investe_mkt: payload.investe_mkt
          });
        }
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'conversion', {
            send_to: 'AW-CONVERSION_ID', // Placeholder configurável
            event_category: 'Candidatura',
            event_label: payload.variante
          });
          window.gtag('event', 'generate_lead', {
            value: 997,
            currency: 'BRL'
          });
        }
      } catch (err) {
        console.warn('[Propenza] Aviso de rastreamento de pixel:', err);
      }

      if (successQualified) successQualified.style.display = 'block';

      // Alterna para tela de confirmação dentro do pop-up
      if (modalFormContainer) modalFormContainer.style.display = 'none';
      if (modalSuccessScreen) modalSuccessScreen.classList.add('active');
    });
  }

  // =========================================================================
  // 5. FAQ ACORDEÃO (DOBRA 11)
  // =========================================================================
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (btn && answer) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Fecha todos os outros acordeões
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('open');
            const otherAns = other.querySelector('.faq-answer');
            if (otherAns) otherAns.style.maxHeight = null;
          }
        });

        // Alterna o atual
        if (isOpen) {
          item.classList.remove('open');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('open');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // =========================================================================
  // 6. ANIMAÇÕES NO SCROLL (TASTE-SKILL SPEC & INTERSECTION OBSERVER)
  // =========================================================================
  const reveals = document.querySelectorAll('.reveal-on-scroll');
  const staggers = document.querySelectorAll('.stagger-card');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -30px 0px'
    });

    reveals.forEach(el => observer.observe(el));
    staggers.forEach(el => observer.observe(el));
  } else {
    // Fallback para navegadores legados
    reveals.forEach(el => el.classList.add('is-visible'));
    staggers.forEach(el => el.classList.add('is-visible'));
  }

  // Navbar background change on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });


  // =========================================================================
  // 7. LIGHTBOX MODAL PARA PRINTS ENTREGUES (EVENT DELEGATION & ROBUST HANDLERS)
  // =========================================================================
  function openPrintLightbox(src, title) {
    const modal = document.getElementById('print-lightbox-modal');
    const img = document.getElementById('print-lightbox-img');
    const titleEl = document.getElementById('print-lightbox-title');
    if (modal && img) {
      img.src = src;
      if (titleEl) titleEl.textContent = title || 'Growth Map | Diagnóstico Estratégico';
      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closePrintLightbox() {
    const modal = document.getElementById('print-lightbox-modal');
    if (modal) {
      modal.classList.remove('is-open');
      document.body.style.overflow = '';
    }
  }

  // Delegated click handler on document for maximum reliability
  document.addEventListener('click', (e) => {
    // If click is on close button
    if (e.target.closest('#print-lightbox-close')) {
      e.preventDefault();
      closePrintLightbox();
      return;
    }
    // If click is on backdrop
    const modal = document.getElementById('print-lightbox-modal');
    if (e.target === modal) {
      closePrintLightbox();
      return;
    }
    // If click is on print card or trigger
    const trigger = e.target.closest('.print-card-interactive, .print-lightbox-trigger');
    if (trigger) {
      e.preventDefault();
      const src = trigger.getAttribute('data-print-src') || trigger.querySelector('img')?.getAttribute('src');
      const title = trigger.getAttribute('data-print-title') || trigger.querySelector('h4')?.textContent || 'Growth Map | Diagnóstico Estratégico';
      if (src) openPrintLightbox(src, title);
    }
  });

  // Double observer for Dobra 6 cards sequential scroll
  const dobra6Cards = document.querySelectorAll('#entregaveis .stagger-card');
  if (dobra6Cards.length > 0 && 'IntersectionObserver' in window) {
    const cardObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -30px 0px'
    });
    dobra6Cards.forEach((c, idx) => {
      c.style.transitionDelay = `${(idx % 2) * 0.12}s`;
      cardObs.observe(c);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && printLightbox && printLightbox.classList.contains('is-open')) {
      closePrintLightbox();
    }
  });

})();
