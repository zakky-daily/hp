'use strict'

let slides = null;
let button_left = null;
let button_right = null
let markers = null;
let count = 0;
let index = 0;

function scrollHighlight(i) {
    slides.scrollTo({
        left: (slides.scrollWidth - slides.clientWidth) * i / (count - 1),
        behavior: 'smooth'
    });
}

function updateHighlight() {
    index = Math.round(slides.scrollLeft / (slides.scrollWidth - slides.clientWidth) * (count - 1));

    // button更新
    button_left.classList.toggle('button-enable', index > 0);
    button_right.classList.toggle('button-enable', index < count-1);

    // marker更新
    for (let i=0; i<count; i++) {
        markers.children[i].classList.toggle("marker-now", i === index);
    }
}

function initHighlight() {

    slides = document.querySelector('.highlight > .viewport > .slides');
    button_left = document.querySelector('.highlight > .viewport > .buttons > .button-left');
    button_right = document.querySelector('.highlight > .viewport > .buttons > .button-right');
    markers = document.querySelector('.highlight > .markers');
    count = slides.children.length;

    // buttonイベント登録
    button_left.addEventListener('click', () => scrollHighlight(index - 1));
    button_right.addEventListener('click', () => scrollHighlight(index + 1));
    
    // marker追加
    for (let i=0; i<count; i++) {
        const marker = document.createElement('div');
        marker.className = "marker";
        marker.addEventListener('click', () => scrollHighlight(i));
        markers.appendChild(marker);
    }

    updateHighlight();
    slides.addEventListener("scroll", updateHighlight);
}

// 初期呼び出し
$(window).on('load', () => {
    initHighlight();
});
