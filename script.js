
/* =====================================
   NAVEGAÇÃO ENTRE AS ABAS
===================================== */

function showPage(pageId) {

  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });

  const page = document.getElementById(pageId);

  if (!page) return;

  page.classList.add('active');

  const activeLink = document.querySelector(
    `.nav-link[data-page="${pageId}"]`
  );

  if (activeLink) {
    activeLink.classList.add('active');
  }

  closeMobileMenu();

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

  observeElements();
}


/* =====================================
   MENU MOBILE
===================================== */

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

function closeMobileMenu() {
  navMenu.classList.remove('open');
  menuToggle.textContent = '☰';
  menuToggle.setAttribute('aria-expanded', 'false');
}

menuToggle.addEventListener('click', () => {

  const isOpen = navMenu.classList.toggle('open');

  menuToggle.textContent = isOpen ? '✕' : '☰';

  menuToggle.setAttribute(
    'aria-expanded',
    String(isOpen)
  );

});

document.querySelectorAll('.nav-link').forEach(link => {

  link.addEventListener('click', () => {
    showPage(link.dataset.page);
  });

});


/* =====================================
   FILTRO DOS SERVIÇOS
===================================== */

const categoryButtons = document.querySelectorAll(
  '.category-btn[data-category]'
);

const serviceCards = document.querySelectorAll(
  '.service-card'
);

function filterServices(category) {

  categoryButtons.forEach(button => {

    button.classList.toggle(
      'active',
      button.dataset.category === category
    );

  });

  serviceCards.forEach(card => {

    card.style.display =
      card.dataset.category === category
        ? 'flex'
        : 'none';

  });

}

categoryButtons.forEach(button => {

  button.addEventListener('click', () => {
    filterServices(button.dataset.category);
  });

});

filterServices('cabelos');


/* =====================================
   FILTRO DA GALERIA
===================================== */

const galleryFilterButtons = document.querySelectorAll(
  '.gallery-filters [data-filter]'
);

const galleryCards = document.querySelectorAll(
  '.gallery-card'
);

galleryFilterButtons.forEach(button => {

  button.addEventListener('click', () => {

    const filter = button.dataset.filter;

    galleryFilterButtons.forEach(item => {

      item.classList.toggle(
        'active',
        item === button
      );

    });

    galleryCards.forEach(card => {

      const matches =
        filter === 'todos' ||
        card.dataset.kind === filter;

      card.style.display = matches ? '' : 'none';

      if (!matches) {
        const video = card.querySelector('video');

        if (video) {
          video.pause();
        }
      }

    });

  });

});


/* =====================================
   CONTROLE DOS VÍDEOS
===================================== */

// Impede vários vídeos de tocarem juntos.

document.querySelectorAll('.gallery-card video').forEach(video => {

  video.addEventListener('play', () => {

    document.querySelectorAll('.gallery-card video').forEach(other => {

      if (other !== video) {
        other.pause();
      }

    });

  });

});


/* =====================================
   AGENDAMENTO WHATSAPP
===================================== */

const whatsappNumber = '5562991097869';

function bookService(serviceName) {

  const message =
    `Olá! Gostaria de saber mais sobre o serviço de ${serviceName} e consultar os horários disponíveis.`;

  const url =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(url, '_blank', 'noopener');

}


/* =====================================
   ANIMAÇÕES
===================================== */

let revealObserver;

function observeElements() {

  const elements = document.querySelectorAll(
    '.page.active .reveal:not(.visible)'
  );

  if (!('IntersectionObserver' in window)) {

    elements.forEach(element => {
      element.classList.add('visible');
    });

    return;
  }

  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add('visible');

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );

  elements.forEach(element => {
    revealObserver.observe(element);
  });

}


/* =====================================
   INICIALIZAÇÃO
===================================== */

document.addEventListener('DOMContentLoaded', () => {

  observeElements();

  filterServices('cabelos');

});
