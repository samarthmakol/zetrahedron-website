/* ==========================================================
   ZETRAHEDRON: one script for all pages

   1 Menu and buttons on phones   5 Sponsorship planner
   2 Home: five languages         6 Contact form
   3 Video player                 7 Copy buttons
   4 Episodes: search, filter and sort

   Each part first checks that its element is on the page,
   because all pages share this file.
   The list of episodes is in episodes.js.
   ========================================================== */

const PHONE = '917901918816';              // 91 is the country code of India
const EMAIL = 'samarthmakol7@gmail.com';


/* ===== 1. MENU AND BUTTONS ON PHONES ===== */

const menu = document.querySelector('.menu');
const menuButton = document.querySelector('.menu-button');

function showMenu(isOpen) {
    menu.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', isOpen);
    menuButton.textContent = isOpen ? 'Close' : 'Menu';
}

menuButton.addEventListener('click', () => showMenu(!menu.classList.contains('is-open')));

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') showMenu(false);
});

// The two buttons at the bottom appear after the first screen
const phoneBar = document.querySelector('.phone-bar');

if (phoneBar) {
    const showPhoneBar = () => phoneBar.classList.toggle('is-shown', window.scrollY > 500);
    window.addEventListener('scroll', showPhoneBar, { passive: true });
    showPhoneBar();
}


/* ===== 2. HOME: ONE QUESTION, FIVE LANGUAGES =====
   The question types itself out in one language after another, once.
   When the visitor chooses a language, it stays on that one. */

const languages = document.querySelector('.languages');

if (languages) {
    const buttons = [...languages.querySelectorAll('button')];
    const question = languages.querySelector('.question');
    const typed = languages.querySelector('.typed');
    const answerLink = languages.querySelector('.answer-link');
    const lessMovement = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let typing = null;                     // adds one letter after another
    let waiting = null;                    // waits before the next language

    // In Hindi, "नी" is one letter but two characters. The Segmenter keeps such letters whole
    function splitLetters(text, language) {
        if (lessMovement || !Intl.Segmenter) return [text];
        return [...new Intl.Segmenter(language).segment(text)].map(part => part.segment);
    }

    function showLanguage(button) {
        const letters = splitLetters(button.dataset.question, button.lang);
        let shown = 0;

        clearInterval(typing);
        typing = setInterval(() => {
            shown += 1;
            typed.textContent = letters.slice(0, shown).join('');
            if (shown >= letters.length) clearInterval(typing);
        }, 60);

        buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
        question.lang = button.lang;
        question.querySelector('.hidden-text').textContent = button.dataset.question;      // for screen readers
        answerLink.textContent = `Answer in ${button.dataset.language}`;
        answerLink.href = `contact.html?for=guest&language=${button.dataset.language}`;
    }

    // Shows every language once and ends with the first one again
    function changeByItself(position) {
        waiting = setTimeout(() => {
            showLanguage(buttons[position % buttons.length]);
            if (position < buttons.length) changeByItself(position + 1);
        }, 3400);
    }

    languages.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        clearTimeout(waiting);
        showLanguage(button);
    });

    // The visitor is about to choose, so nothing changes by itself any more
    for (const type of ['pointerover', 'focusin']) {
        languages.addEventListener(type, event => {
            if (event.target.closest('button, a')) clearTimeout(waiting);
        });
    }

    // It starts when this part comes into view
    if (!lessMovement) {
        const watcher = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            watcher.disconnect();
            changeByItself(1);
        }, { threshold: 0.5 });
        watcher.observe(languages);
    }
}


/* ===== 3. VIDEO PLAYER ===== */

const player = document.querySelector('.player');

function playEpisode(id) {
    const episode = EPISODES.find(item => item.id === id);
    if (!episode) return;

    const video = document.createElement('iframe');
    video.src = `https://www.youtube-nocookie.com/embed/${episode.video}?autoplay=1&rel=0`;
    video.title = `${episode.guest}: ${episode.topic}`;
    video.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    video.referrerPolicy = 'strict-origin-when-cross-origin';
    player.querySelector('.player-screen').replaceChildren(video);

    player.querySelector('#player-topic').textContent = episode.topic;
    player.querySelector('.player-guest').textContent = `${episode.guest}, ${episode.role}. ${episode.minutes} minutes.`;
    player.querySelector('.player-about').textContent = episode.about;
    player.querySelector('.text-link').href = `https://www.youtube.com/watch?v=${episode.video}`;
    player.showModal();
}

if (player) {
    // One listener for the whole page (event delegation) instead of one per picture
    document.addEventListener('click', event => {
        const opener = event.target.closest('[data-episode]');
        if (!opener) return;
        event.preventDefault();
        playEpisode(opener.dataset.episode);
    });

    player.querySelector('.player-close').addEventListener('click', () => player.close());

    // A click on the dark area around the player closes it too
    player.addEventListener('click', event => {
        if (event.target === player) player.close();
    });

    // Removing the video also stops its sound
    player.addEventListener('close', () => player.querySelector('.player-screen').replaceChildren());
}


/* ===== 4. EPISODES: SEARCH, FILTER AND SORT ===== */

const finder = document.querySelector('.finder');

if (finder) {
    const list = document.querySelector('.episode-list');
    const pattern = document.querySelector('#episode-pattern');
    const count = document.querySelector('.finder-count');
    const nothing = document.querySelector('.nothing-found');
    const openPlace = list.querySelector('.open-place');          // the gold card stays at the end

    const ORDER = {
        newest: (a, b) => b.date.localeCompare(a.date),
        watched: (a, b) => b.views - a.views,
        longest: (a, b) => b.minutes - a.minutes
    };

    function makeCard(episode) {
        const card = pattern.content.cloneNode(true);
        const button = card.querySelector('button');
        button.dataset.episode = episode.id;
        button.querySelector('b').textContent = episode.topic;
        card.querySelector('p').textContent = `${episode.guest}, ${episode.minutes} minutes`;

        if (episode.photo) {
            const photo = document.createElement('img');
            photo.src = episode.photo;
            photo.alt = '';
            photo.loading = 'lazy';
            button.querySelector('.picture').prepend(photo);
        } else {
            const role = document.createElement('small');
            role.textContent = episode.role;
            const nameCard = document.createElement('span');
            nameCard.className = 'topic-card';
            nameCard.append(episode.guest, role);
            button.querySelector('.picture').prepend(nameCard);
        }
        return card;
    }

    function showEpisodes() {
        const words = finder.elements.search.value.trim().toLowerCase();
        const group = finder.elements.group.value;

        const found = EPISODES
            .filter(episode => group === 'all' || episode.group === group)
            .filter(episode => `${episode.guest} ${episode.role} ${episode.topic} ${episode.about}`.toLowerCase().includes(words))
            .sort(ORDER[finder.elements.sort.value]);

        list.replaceChildren(...found.map(makeCard), openPlace);
        list.hidden = found.length === 0;
        count.textContent = found.length === 1 ? '1 episode' : `${found.length} episodes`;

        nothing.hidden = found.length > 0;
        nothing.querySelector('h2 span').textContent = words || 'this';
        nothing.querySelector('a').href = `contact.html?for=guest&topic=${encodeURIComponent(words)}`;
    }

    finder.addEventListener('input', showEpisodes);
    finder.addEventListener('submit', event => event.preventDefault());
    showEpisodes();

    // A link such as episodes.html#hitesh-gulati opens that episode
    if (window.location.hash) playEpisode(window.location.hash.slice(1));
}


/* ===== 5. SPONSORSHIP PLANNER ===== */

const planner = document.querySelector('.planner');

if (planner) {
    const places = planner.querySelectorAll('[data-place]');
    const firstText = [...places].map(place => place.textContent);        // shown until a brand is written

    function showPlan() {
        const brand = planner.querySelector('#planner-brand').value.trim();
        const chosen = [...planner.querySelectorAll('input:checked')].map(box => box.value);

        places.forEach((place, index) => {
            const isChosen = chosen.includes(place.dataset.place);
            place.classList.toggle('is-chosen', isChosen);
            place.textContent = brand && isChosen
                ? place.dataset.withBrand.replace('{brand}', brand)
                : firstText[index];
        });

        const total = planner.querySelectorAll('.is-chosen').length;
        planner.querySelector('.planner-result').textContent =
            total === 0 ? 'Select at least one place for your brand.' :
            total === 1 ? 'Your brand appears in 1 place.' : `Your brand appears in ${total} places.`;

        planner.querySelector('#planner-link').href =
            `contact.html?for=sponsor&want=${chosen.join(',')}&brand=${encodeURIComponent(brand)}`;
    }
    planner.addEventListener('input', showPlan);
    showPlan();
}


/* ===== 6. CONTACT FORM ===== */

const form = document.querySelector('#contact-form');

if (form) {
    const groups = form.querySelectorAll('.group');
    const status = form.querySelector('.form-status');
    const answers = form.elements;

    // The opening line of the message for each choice
    const WISH = {
        guest: 'I would like to be a guest on the show.',
        sponsor: 'I would like to sponsor an episode.',
        question: 'I have a question.'
    };

    // Only the questions for the chosen service are shown. A disabled group is not checked or sent
    function showGroup() {
        groups.forEach(group => {
            const isChosen = group.dataset.kind === answers.kind.value;
            group.hidden = !isChosen;
            group.disabled = !isChosen;
        });
    }

    // Writes the message under an empty field, or removes it when the field is filled in
    function checkField(field) {
        const message = field.checkValidity() && field.value.trim() ? '' : field.dataset.error;
        let error = field.parentElement.querySelector('.error');
        if (!error) {
            error = document.createElement('span');
            error.className = 'error';
            error.id = `${field.id}-error`;
            field.setAttribute('aria-describedby', error.id);
            field.after(error);
        }
        error.textContent = message;
        field.setAttribute('aria-invalid', message !== '');
        return message === '';
    }

    // Collects the answers as lines such as "Topic: Starting a small business"
    function writeMessage() {
        const lines = [];
        form.querySelectorAll('[data-label]').forEach(item => {
            if (item.closest('.group')?.disabled) return;
            const answer = item.tagName === 'FIELDSET'
                ? [...item.querySelectorAll('input:checked')].map(box => box.value).join(', ')
                : item.value.trim();
            if (answer) lines.push(`${item.dataset.label}: ${answer}`);
        });
        return `Hello Zetrahedron,\n\n${WISH[answers.kind.value]}\n\n${lines.join('\n')}`;
    }

    function showStatus(app, link, message) {
        const text = document.createElement('p');
        const again = document.createElement('a');
        again.href = link;
        again.textContent = 'open it here';
        text.append(`${app} is opening with your message. Please press send there to complete your enquiry. If it did not open, `, again, ' or copy the message: ');
        const copyButton = document.createElement('button');
        copyButton.type = 'button';
        copyButton.className = 'copy';
        copyButton.textContent = 'Copy';
        copyButton.dataset.copy = message;
        text.append(copyButton);
        status.replaceChildren(text);
    }

    form.noValidate = true;                // our own messages replace the browser's pop-ups
    form.addEventListener('change', event => { if (event.target.name === 'kind') showGroup(); });
    form.addEventListener('input', event => {
        if (event.target.hasAttribute('aria-invalid')) checkField(event.target);
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        const fields = [...form.querySelectorAll('[required]')].filter(field => !field.closest('.group')?.disabled);
        const wrong = fields.filter(field => !checkField(field));
        if (wrong.length > 0) {
            wrong[0].focus();
            return;
        }

        const message = writeMessage();
        if (event.submitter?.value === 'email') {
            const link = `mailto:${EMAIL}?subject=${encodeURIComponent(WISH[answers.kind.value])}&body=${encodeURIComponent(message.replaceAll('\n', '\r\n'))}`;
            window.location.href = link;
            showStatus('Your email app', link, message);
        } else {
            const link = `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
            window.open(link, '_blank', 'noopener');
            showStatus('WhatsApp', link, message);
        }
    });

    // The date can only be from tomorrow onwards
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    answers.date.min = tomorrow.toLocaleDateString('en-CA');          // en-CA writes dates as 2026-12-31

    // Other pages send choices in the address, such as contact.html?for=sponsor&want=mention
    const choices = new URLSearchParams(window.location.search);
    if (choices.get('for') in WISH) answers.kind.value = choices.get('for');
    if (choices.get('topic')) answers.topic.value = choices.get('topic');
    if (choices.get('language')) answers.language.value = choices.get('language');
    if (choices.get('brand')) answers.brand.value = choices.get('brand');
    for (const name of (choices.get('want') || '').split(',')) {
        if (['mention', 'segment', 'shoutouts'].includes(name)) answers[name].checked = true;
    }
    showGroup();
}


/* ===== 7. COPY BUTTONS ===== */

document.addEventListener('click', async event => {
    const button = event.target.closest('[data-copy]');
    if (!button) return;
    try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = 'Copied';
    } catch {
        button.textContent = 'Please copy manually';                   // the browser did not allow copying
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
});
