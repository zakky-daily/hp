'use strict'

$(window).on('load', () => {
    if (new URLSearchParams(location.search).get('link') === 'false') {
        const spotlight = document.querySelector('.spotlight');
        spotlight.removeAttribute('href');
        spotlight.classList.remove('spotlight-link');
    }
});
