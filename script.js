const imageSlots = document.querySelectorAll('.image-slot[data-image]');

imageSlots.forEach((slot) => {
    const image = slot.querySelector('img') || new Image();
    image.alt = slot.dataset.label || 'Portfolio photograph';
    if (!image.getAttribute('src')) image.src = slot.dataset.image;
    if (!image.isConnected) slot.prepend(image);

    const showImage = () => {
        if (image.naturalWidth > 0) slot.classList.add('has-image');
    };
    image.addEventListener('load', showImage);
    if (image.complete) showImage();
});

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
    mainNav.classList.toggle('is-open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
    });
});
