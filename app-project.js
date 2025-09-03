const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');

menu.addEventListener('click', function() {
    menu.classList.toggle('is-active'); 
    menuLinks.classList.toggle('active');
});

document.querySelector('.services__card1').addEventListener('click', function() {
    window.location.href = 'projects-Eden Project.html';
});

document.querySelector('.services__card2').addEventListener('click', function() {
    window.location.href = 'projects-The Bioclimatic Skyscraper.html';
});

document.querySelector('.services__card3').addEventListener('click', function() {
    window.location.href = 'projects-BJ Daxing International Airport.html';
});

