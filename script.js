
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
  menuToggle.setAttribute('aria-expanded', String(isOpen));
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

const serviceCards = document.querySelectorAll('.service-card');

function filterServices(category) {
  categoryButtons.forEach(button => {
    button.classList.toggle(
      'active',
      button.dataset.category === category
    );
  });

  serviceCards.forEach(card => {
    card.style.display =
      card.dataset.category === category ? 'flex' : 'none';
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

const galleryCards = document.querySelectorAll('.gallery-card');

galleryFilterButtons.forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    galleryFilterButtons.forEach(item => {
      item.classList.toggle('active', item === button);
    });

    galleryCards.forEach(card => {
      const matches =
        filter === 'todos' || card.dataset.kind === filter;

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
   CONFIGURAÇÃO DO WHATSAPP
===================================== */

const whatsappNumber = '5562991097869';


/* =====================================
   PREENCHER SERVIÇO NO AGENDAMENTO
===================================== */

function bookService(serviceName) {
  const serviceSelect = document.getElementById('bookingService');

  if (serviceSelect) {
    const matchingOption = Array.from(serviceSelect.options).find(
      option => option.value === serviceName
    );

    if (matchingOption) {
      serviceSelect.value = serviceName;
    }
  }

  showPage('agendamento');
}


/* =====================================
   DATA MÍNIMA DO AGENDAMENTO
===================================== */

function getLocalDateString() {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

const bookingDate = document.getElementById('bookingDate');

if (bookingDate) {
  bookingDate.min = getLocalDateString();
}


/* =====================================
   ENVIO DO FORMULÁRIO PELO WHATSAPP
===================================== */

const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const customerName = document
      .getElementById('customerName')
      .value.trim();

    const service = document
      .getElementById('bookingService')
      .value;

    const date = document
      .getElementById('bookingDate')
      .value;

    const time = document
      .getElementById('bookingTime')
      .value;

    const observations = document
      .getElementById('bookingMessage')
      .value.trim();

    // Verifica se os campos obrigatórios foram preenchidos.

    if (!customerName || !service || !date || !time) {
      alert('Por favor, preencha todos os campos obrigatórios.');
      return;
    }

    // Impede o envio de uma data anterior à data atual.

    if (date < getLocalDateString()) {
      alert('Por favor, escolha uma data válida.');
      return;
    }

    // Converte a data para o formato brasileiro.

    const dateParts = date.split('-');
    const formattedDate =
      `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;

    // Monta a mensagem que será enviada ao salão.

    let message =
      `Olá! Gostaria de consultar a disponibilidade de um horário no Nara Espaço Beleza.\n\n` +
      `*Nome:* ${customerName}\n` +
      `*Serviço:* ${service}\n` +
      `*Data desejada:* ${formattedDate}\n` +
      `*Horário desejado:* ${time}`;

    if (observations) {
      message += `\n*Observações:* ${observations}`;
    }

    message +=
      '\n\nPoderiam confirmar se esse horário está disponível?';

    const whatsappURL =
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    // Abre o WhatsApp com a mensagem preenchida.

    window.open(whatsappURL, '_blank', 'noopener');
  });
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

  if (bookingDate) {
    bookingDate.min = getLocalDateString();
  }
});
