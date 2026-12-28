(() => {
    const dialog = document.querySelector('#image-lightbox');
    const preview = document.querySelector('#lightbox-image');

    const images = document.querySelectorAll(
        '#commissions .art-examples img, ' +
        '#commissions .art-examples2 img, ' +
        '#gallery .art-examples img'
    );

    images.forEach(image => {
        image.addEventListener('click', () => {
            preview.src = image.currentSrc || image.src;
            preview.alt = image.alt || 'Artwork preview';

            dialog.showModal();
        });
    });

    dialog.addEventListener('click', event => {
        if (event.target === dialog) {
            dialog.close();
        }
    });

    dialog.addEventListener('close', () => {
        preview.removeAttribute('src');
        preview.alt = '';
    });
})();
