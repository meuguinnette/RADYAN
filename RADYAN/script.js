document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const sideMenu = document.getElementById('sideMenu');
    const menuLabel = document.querySelector('.menu-label');

    // Le menu est affiché par défaut (.side-menu.open dans le CSS) pour correspondre à la maquette.
    // Cette fonction permet de le masquer/afficher au clic.

    hamburger.addEventListener('click', () => {
        sideMenu.classList.toggle('open');

        // Gérer le texte 'MENU' en rotation
        if (sideMenu.classList.contains('open')) {
            // Déplacer le texte 'MENU' à gauche (visible)
            menuLabel.style.right = '320px';
        } else {
            // Déplacer le texte 'MENU' plus à droite (caché ou hors champ)
            menuLabel.style.right = '0px'; 
        }
    });

    // Optionnel: Ajouter l'événement de défilement pour la flèche
    const scrollArrow = document.querySelector('.scroll-arrow-box');
    scrollArrow.addEventListener('click', () => {
        // Définit où la page doit défiler. 100vh pour défiler d'une "page" complète.
        window.scrollBy({
            top: window.innerHeight, 
            behavior: 'smooth'
        });
    });
});
