'use strict';

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnOpenModal = document.querySelectorAll('.show-modal');

const OpenModal = function() {
    // console.log(`Button Clicked`);
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
};

const CloseModal = function() {
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
};

console.log(btnOpenModal);

for (let i = 0; i < btnOpenModal.length; i++)
    btnOpenModal[i].addEventListener(`click`, OpenModal);

btnCloseModal.addEventListener(`click`, CloseModal);
overlay.addEventListener(`click`, CloseModal);

document.addEventListener(`keydown`, function(e) {
    console.log(e.key);

    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        CloseModal();
    }
});

// btnCloseModal.addEventListener(`click`, function() {
//     console.log(btnCloseModal);

//     modal.classList.add('hidden');
//     overlay.classList.add('hidden');
// });

// overlay.addEventListener(`click`, function() {
//     console.log(overlay);

//     modal.classList.add('hidden');
//     overlay.classList.add('hidden');
// });