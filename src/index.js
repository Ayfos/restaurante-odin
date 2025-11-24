import './css/style.css';
import createHomePage from './home-page.js';
import createMenuPage from './menu-page.js';
import createContactPage from './contact-page.js';
import createAboutPage from './about-page.js';


const contentDiv = document.getElementById('content');

// Función para limpiar y cargar contenido
function loadPage(pageCreator) {
    contentDiv.innerHTML = ''; // Limpiar contenido
    contentDiv.appendChild(pageCreator()); // Cargar nueva página
}

// Cargar página de inicio al inicio
loadPage(createHomePage);

// Event listeners para los botones
document.getElementById('home-btn').addEventListener('click', () => {
    loadPage(createHomePage);
});

document.getElementById('menu-btn').addEventListener('click', () => {
    loadPage(createMenuPage);
});

document.getElementById('contact-btn').addEventListener('click', () => {
    loadPage(createContactPage);
});

document.getElementById('about-btn').addEventListener('click', () => {
    loadPage(createAboutPage);
})