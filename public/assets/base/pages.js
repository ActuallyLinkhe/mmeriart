(() => {
    const pages = document.querySelectorAll('#container > .page');
    const links = document.querySelectorAll('nav a');

    function showPage() {
        let pageId = location.hash.slice(1) || 'home';

        if (!Array.from(pages).some(page => page.id === pageId)) {
            pageId = 'home';
        }

        pages.forEach(page => {
            page.hidden = page.id !== pageId;
        });

        links.forEach(link => {
            link.classList.toggle(
                'active',
                link.getAttribute('href') === `#${pageId}`
            );
        });
    }

    window.addEventListener('hashchange', showPage);

    showPage();
})();
