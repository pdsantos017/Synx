document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('product-search');
    const productCards = document.querySelectorAll('.product-card');
    const filterButtons = document.querySelectorAll('.filter-btn');

    let currentCategory = 'todos';

    function applyFilters() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';

        productCards.forEach(card => {
            const title = card.querySelector('.product-title').textContent.toLowerCase();
            const tag = card.querySelector('.product-tag').textContent.toLowerCase().trim();

            const matchesSearch = title.includes(searchTerm);
            const matchesCategory = (currentCategory === 'todos' || tag === currentCategory);

            if (matchesSearch && matchesCategory) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', applyFilters);
    }

    if (filterButtons.length >= 2) {
        filterButtons.forEach((btn, index) => {
            btn.addEventListener('click', function() {
                filterButtons.forEach(b => b.style.borderColor = 'var(--border-color)');
                this.style.borderColor = 'var(--accent-light)';

                if (index === 0) {
                    currentCategory = currentCategory === 'plano' ? 'todos' : 'plano';
                } else if (index === 1) {
                    currentCategory = currentCategory === 'curso' ? 'todos' : 'curso';
                }

                applyFilters();
            });
        });
    }
});