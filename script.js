const button = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');

function closeNav() {
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', 'false');
    button.setAttribute('aria-label', 'Open navigation');
}

button.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
    button.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
        closeNav();
        button.focus();
    }
});

function node(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
}

async function loadContent() {
    try {
        const res = await fetch('./events.json?v=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) throw Error('Unable to load updates');
        const data = await res.json();
        if (data.logo) {
    const hero = document.querySelector('.hero-visual');

    if (hero) {
        const image = document.createElement('img');
        image.alt = 'Yogini Yodheya official logo';

        Object.assign(image.style, {
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            padding: '24px'
        });

        image.onload = () => {
            hero.replaceChildren(image);
            hero.style.background = '#fffaf7';
            hero.setAttribute(
                'aria-label',
                'Yogini Yodheya official logo'
            );
        };

        image.src = data.logo;
    }
}

        if (typeof data.contactEmail === 'string' &&
            data.contactEmail.length <= 254 &&
            /^[a-zA-Z0-9._+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(data.contactEmail)) {
            const footer = document.querySelector('.footer-bottom span:last-child');

            if (footer) {
                const label = node('span', '', 'Contact: ');
                const contact = node('a', '', data.contactEmail);
                contact.href = 'mailto:' + data.contactEmail;
                contact.style.textDecoration = 'underline';
                contact.style.overflowWrap = 'anywhere';
                label.append(contact);
                footer.replaceWith(label);
            }
        }

        if (typeof data.logo === 'string' &&
            /^[a-zA-Z0-9_-]+\.(png|jpg|jpeg|webp)$/i.test(data.logo)) {
            for (const mark of document.querySelectorAll('.brand-mark')) {
                const logo = node('img');
                logo.src = data.logo;
                logo.alt = '';
                logo.width = 42;
                logo.height = 42;
                logo.style.objectFit = 'contain';
                logo.style.flexShrink = '0';
                logo.addEventListener('error', () => logo.replaceWith(mark), {once: true});
                mark.replaceWith(logo);
            }
        }

        for (const key of ['sessions', 'girls', 'instructors']) {
            const el = document.getElementById(key + '-count');
            el.replaceChildren(
                document.createTextNode(String(data.impact[key])),
                node('span', '', '+')
            );
        }

        const list = document.getElementById('event-list');

        if (!data.events.length) return;

        list.replaceChildren();

        for (const event of data.events) {
            const card = node('article', 'event-card');

            if (event.photos.length) {
                const imgs = node('div', 'event-images' +
                    (event.photos.length > 1 ? ' multi' : ''));

                for (const photo of event.photos) {
                    const img = node('img');
                    img.src = photo.src;
                    img.alt = photo.alt || 'Event photograph';
                    img.loading = 'lazy';
                    imgs.append(img);
                }

                card.append(imgs);
            }

            const body = node('div', 'event-text');

            const meta = [
                event.event_date
                    ? new Date(event.event_date + 'T12:00:00').toLocaleDateString(
                        undefined, {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })
                    : '',
                event.location
            ].filter(Boolean).join(' · ');

            if (meta) body.append(node('p', 'event-meta', meta));

            body.append(
                node('h3', '', event.title),
                node('p', 'event-description', event.description)
            );

            if (event.link) {
                const link = node('a', 'text-link', 'View related coverage');
                link.href = event.link;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                body.append(link);
            }

            card.append(body);
            list.append(card);
        }

    } catch (e) {
        document.getElementById('event-list').textContent =
            'Event updates are temporarily unavailable.';
    }
}

loadContent();
