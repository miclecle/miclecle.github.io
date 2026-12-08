use strict;

    const searchInput = document.getElementById('search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.doc-item');
    let currentCat = 'all';

    function filterDocs() {
      const query = searchInput.value.toLowerCase();
      items.forEach(item => {
        const matchesCat = currentCat === 'all' || item.dataset.cat === currentCat;
        const matchesText = item.textContent.toLowerCase().includes(query);
        item.style.display = (matchesCat && matchesText) ? 'flex' : 'none';
      });
    }

    searchInput.addEventListener('input', filterDocs);
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCat = btn.dataset.cat;
        filterDocs();
      });
    });
