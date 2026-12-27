const changelogLink = document.querySelector('#changelog-link');
const changelogDialog = document.querySelector('#changelog-dialog');
const changelogContent = document.querySelector('#changelog-content');

// Render only the generated Markdown format, never arbitrary HTML.
function decodeText(text) {
    return text.replace(/&(amp|lt|gt);/g, (_, entity) => ({
        amp: '&', lt: '<', gt: '>'
    })[entity]);
}

function renderChangelog(markdown) {
    const fragment = document.createDocumentFragment();
    let list;
    let item;
    let details;
    for (const line of markdown.split(/\r?\n/)) {
        if (line.startsWith('## ')) {
            const heading = document.createElement('h3');
            heading.textContent = line.slice(3);
            list = document.createElement('ul');
            fragment.append(heading, list);
            item = details = null;
        } else if (list && line.startsWith('- ')) {
            item = document.createElement('li');
            const match = line.slice(2).match(/^(.*) <small>(.*)<\/small>$/);
            item.textContent = decodeText(match ? match[1] : line.slice(2));
            if (match) {
                const time = document.createElement('small');
                time.textContent = ' ' + decodeText(match[2]);
                item.append(time);
            }
            list.append(item);
            details = null;
        } else if (item && line.startsWith('    - <small>')) {
            if (!details) {
                details = document.createElement('ul');
                item.append(details);
            }
            const detail = document.createElement('li');
            const small = document.createElement('small');
            small.textContent = decodeText(line.slice(13, -8));
            detail.append(small);
            details.append(detail);
        }
    }
    changelogContent.replaceChildren(fragment);
}

changelogLink.addEventListener('click', async (event) => {
    event.preventDefault();
    changelogDialog.showModal();
    changelogContent.textContent = 'Loading changelog…';
    try {
        const response = await fetch(changelogLink.href, { cache: 'no-cache' });
        if (!response.ok) throw new Error('Changelog unavailable');
        renderChangelog(await response.text());
    } catch {
        changelogContent.textContent = 'Could not load the changelog. Please try again later.';
    }
});

changelogDialog.addEventListener('click', (event) => {
    if (event.target !== changelogDialog) return;
    const rect = changelogDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) {
        changelogDialog.close();
    }
});
