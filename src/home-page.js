
import restaurantHero from './images/restaurant-hero.jpg';

function createHomePage() {
    const content = document.createElement('div');
    content.classList.add('home-content');

    // HERO SECTION
    const heroSection = document.createElement('section');
    heroSection.classList.add('hero');
    heroSection.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${restaurantHero})`;

    const restaurantName = document.createElement('h1');
    restaurantName.textContent = 'Aura Grill';

    const slogan = document.createElement('p');
    slogan.textContent = 'Donde cada bocado crea su propia aura';
    slogan.classList.add('slogan');

    const ctaButton = document.createElement('button');
    ctaButton.textContent = 'Descubrir Menú';
    ctaButton.classList.add('cta-button');

    ctaButton.addEventListener('click', () => {
        document.getElementById('menu-btn').click();
    });

    heroSection.appendChild(restaurantName);
    heroSection.appendChild(slogan);
    heroSection.appendChild(ctaButton);

    // SECCIÓN DESCRIPCIÓN
    const descriptionSection = document.createElement('section');
    descriptionSection.classList.add('description');

    const descTitle = document.createElement('h2');
    descTitle.textContent = 'Una Experiencia Sensorial Única';

    const descText = document.createElement('p');
    descText.textContent = 'En Aura Grill, fusionamos técnicas culinarias vanguardistas con ingredientes de la más alta calidad. Cada plato es una obra maestra diseñada para despertar tus sentidos y crear momentos inolvidables alrededor de la mesa.';

    descriptionSection.appendChild(descTitle);
    descriptionSection.appendChild(descText);

    // SECCIÓN ESPECIALIDADES
    const specialtiesSection = document.createElement('section');
    specialtiesSection.classList.add('specialties');

    const specialtiesTitle = document.createElement('h2');
    specialtiesTitle.textContent = 'Nuestras Especialidades';

    const specialtiesGrid = document.createElement('div');
    specialtiesGrid.classList.add('specialties-grid');

    // Especialidad 1
    const specialty1 = document.createElement('div');
    specialty1.classList.add('specialty-item');
    specialty1.innerHTML = `
        <h3>Corte Aura</h3>
        <p>Corte premium madurado 28 días con sales ahumadas</p>
    `;
    
    // Especialidad 2
    const specialty2 = document.createElement('div');
    specialty2.classList.add('specialty-item');
    specialty2.innerHTML = `
        <h3>Risotto de Azafrán</h3>
        <p>Arborio cremoso con azafrán de La Mancha y parmesano</p>
    `;
    
    // Especialidad 3
    const specialty3 = document.createElement('div');
    specialty3.classList.add('specialty-item');
    specialty3.innerHTML = `
        <h3>Bacalao Negro</h3>
        <p>Bacalao confitado con piel crujiente y emulsión cítrica</p>
    `;

    specialtiesGrid.appendChild(specialty1);
    specialtiesGrid.appendChild(specialty2);
    specialtiesGrid.appendChild(specialty3);

    specialtiesSection.appendChild(specialtiesTitle);
    specialtiesSection.appendChild(specialtiesGrid);

    // SECCIÓN HORARIOS
    const hoursSection = document.createElement('section');
    hoursSection.classList.add('hours');

    const hoursTitle = document.createElement('h2');
    hoursTitle.textContent = 'Horarios';

    const hoursList = document.createElement('div');
    hoursList.classList.add('hours-list');
    hoursList.innerHTML = `
        <div class="hour-item">
            <span class="days">Lunes - Jueves</span>
            <span class="time">13:00 - 23:00</span>
        </div>
        <div class="hour-item">
            <span class="days">Viernes - Sábado</span>
            <span class="time">13:00 - 00:00</span>
        </div>
        <div class="hour-item">
            <span class="days">Domingo</span>
            <span class="time">13:00 - 22:00</span>
        </div>
    `;

    hoursSection.appendChild(hoursTitle);
    hoursSection.appendChild(hoursList);

    // AÑADIR TODAS LAS SECCIONES AL CONTENIDO
    content.appendChild(heroSection);
    content.appendChild(descriptionSection);
    content.appendChild(specialtiesSection);
    content.appendChild(hoursSection);

    return content;
}

export default createHomePage;