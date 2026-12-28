(() => {
    const link = document.querySelector('#tos-link');
    const dialog = document.querySelector('#tos-dialog');
    const content = document.querySelector('#tos-content');

    function appendFormattedText(element, text) {
        const parts = text.split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*]+\*|_[^_]+_)/g);

        for (const part of parts) {
            let node;

            if (part.startsWith('**') && part.endsWith('**') ||
                part.startsWith('__') && part.endsWith('__')) {
                node = document.createElement('strong');
                node.textContent = part.slice(2, -2);
            } else if (
                part.startsWith('*') && part.endsWith('*') ||
                part.startsWith('_') && part.endsWith('_')
            ) {
                node = document.createElement('em');
                node.textContent = part.slice(1, -1);
            } else {
                node = document.createTextNode(part);
            }

            element.append(node);
        }
    }

    function renderMarkdown(markdown) {
        const fragment = document.createDocumentFragment();
        let list = null;

        for (const rawLine of markdown.split(/\r?\n/)) {
            const line = rawLine.trim();

            if (!line) {
                list = null;
                continue;
            }

            const heading = line.match(/^(#{1,6})\s+(.+)$/);
            const bullet = line.match(/^[-*+]\s+(.+)$/);
            const numbered = line.match(/^\d+\.\s+(.+)$/);

            if (bullet || numbered) {
                const type = bullet ? 'ul' : 'ol';

                if (!list || list.localName !== type) {
                    list = document.createElement(type);
                    fragment.append(list);
                }

                const item = document.createElement('li');
                appendFormattedText(item, (bullet || numbered)[1]);
                list.append(item);
                continue;
            }

            list = null;

            if (/^(---+|\*\*\*+|___+)$/.test(line)) {
                fragment.append(document.createElement('hr'));
                continue;
            }

            const element = document.createElement(
                heading
                    ? `h${Math.min(heading[1].length + 2, 6)}`
                    : 'p'
            );

            appendFormattedText(
                element,
                heading ? heading[2] : line
            );

            fragment.append(element);
        }

        content.replaceChildren(fragment);
    }

    link.addEventListener('click', async (event) => {
        event.preventDefault();
        dialog.showModal();

        content.textContent = 'Loading terms of service…';

        try {
            const response = await fetch(link.href, {
                cache: 'no-cache'
            });

            if (!response.ok) {
                throw new Error('Terms of service unavailable');
            }

            renderMarkdown(await response.text());
        } catch {
            content.textContent =
                'Could not load the terms of service. Please try again later.';
        }
    });

    dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;

        const rect = dialog.getBoundingClientRect();

        if (event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom) {
            dialog.close();
        }
    });
})();