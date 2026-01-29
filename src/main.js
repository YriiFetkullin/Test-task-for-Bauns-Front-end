import './style.css';

document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.querySelectorAll('.tab-request__btn');
    const cards = document.querySelectorAll('.filter-item');
    const emptyMessage = document.getElementById('no-requests');

    tabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();

            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filterValue = tab.getAttribute('data-filter');
            let foundAny = false;

            cards.forEach(card => {
                if (filterValue === 'all' || card.classList.contains(filterValue)) {
                    card.style.display = 'flex';
                    foundAny = true;
                } else {
                    card.style.display = 'none';
                }
            });

            emptyMessage.style.display = foundAny ? 'none' : 'block';
        });
    });
});