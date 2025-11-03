document.addEventListener('click', (e) => {
  if (e.target.matches('.filters button')) {
    const filter = e.target.getAttribute('data-filter');
    document.querySelectorAll('#gallery .card').forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = '';
      } else card.style.display = 'none';
    });
  }

  if (e.target.matches('.open')) {
    const card = e.target.closest('.card');
    const src = card.querySelector('.thumb').dataset.src;
    openModal(src);
  }

  if (e.target.id === 'close' || e.target.id === 'modal') {
    closeModal();
  }
});

function openModal(src) {
  const modal = document.getElementById('modal');
  const body = document.getElementById('modal-body');
  body.innerHTML = `<iframe width="900" height="506" src="${src}" frameborder="0" allow="autoplay;encrypted-media" allowfullscreen></iframe>`;
  modal.style.display = 'block';
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = document.getElementById('modal');
  document.getElementById('modal-body').innerHTML = '';
  modal.style.display = 'none';
  modal.setAttribute('aria-hidden', 'true');
}
