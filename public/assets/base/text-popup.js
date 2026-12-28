// Shared loading and backdrop behavior for Markdown dialogs.
function setupTextPopup({ link, dialog, content, label, render }) {
    link.addEventListener('click', async (event) => {
        event.preventDefault();
        dialog.showModal();
        content.textContent = `Loading ${label}…`;

        try {
            const response = await fetch(link.href, { cache: 'no-cache' });
            if (!response.ok) throw new Error(`${label} unavailable`);
            render(await response.text());
        } catch {
            content.textContent = `Could not load the ${label}. Please try again later.`;
        }
    });

    dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) {
            dialog.close();
        }
    });
}
