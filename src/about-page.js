function createAboutPage() {
    const content = document.createElement('div');
    content.classList.add('about-content');
    
    const title = document.createElement('h1');
    title.textContent = 'Sobre Aura Grill';
    content.appendChild(title);

    // HISTORIA
    const historySection = document.createElement('section');
    historySection.classList.add('history');
    
    const historyTitle = document.createElement('h2');
    historyTitle.textContent = 'Nuestra Historia';
    
    const historyText = document.createElement('p');
    historyText.textContent = 'Aura Grill nació en 2018 de la visión de la chef Brenda Chalde, quien soñaba con crear un espacio donde la gastronomía trascendiera lo convencional. Combinando técnicas ancestrales con innovación culinaria, hemos creado un concepto único que celebra los sabores puros y las experiencias sensoriales.';
    
    historySection.appendChild(historyTitle);
    historySection.appendChild(historyText);

    // FILOSOFÍA
    const philosophySection = document.createElement('section');
    philosophySection.classList.add('philosophy');
    
    const philosophyTitle = document.createElement('h2');
    philosophyTitle.textContent = 'Nuestra Filosofía';
    
    const philosophyText = document.createElement('p');
    philosophyText.textContent = 'Creemos que cada plato debe contar una historia y despertar emociones. Trabajamos exclusivamente con productores locales y ingredientes de temporada, respetando los procesos naturales y potenciando el sabor auténtico de cada elemento.';
    
    philosophySection.appendChild(philosophyTitle);
    philosophySection.appendChild(philosophyText);

    // EQUIPO
    const teamSection = document.createElement('section');
    teamSection.classList.add('team');
    
    const teamTitle = document.createElement('h2');
    teamTitle.textContent = 'Nuestro Equipo';
    
    const teamGrid = document.createElement('div');
    teamGrid.classList.add('team-grid');
    
    teamGrid.innerHTML = `
        <div class="team-member">
            <h3>Brenda Chalde</h3>
            <p class="position">Chef Ejecutivo</p>
            <p>Formado en el Celler de Can Roca, con 15 años de experiencia en gastronomía de vanguardia.</p>
        </div>
        <div class="team-member">
            <h3>Sofía Porcél</h3>
            <p class="position">Sumiller</p>
            <p>Especialista en maridajes, con certificación internacional y pasión por los vinos de autor.</p>
        </div>
        <div class="team-member">
            <h3>Gina Jiménez</h3>
            <p class="position">Director de Sala</p>
            <p>20 años creando experiencias memorables para nuestros comensales.</p>
        </div>
    `;
    
    teamSection.appendChild(teamTitle);
    teamSection.appendChild(teamGrid);


    content.appendChild(historySection);
    content.appendChild(philosophySection);
    content.appendChild(teamSection);

    return content;
}

export default createAboutPage;