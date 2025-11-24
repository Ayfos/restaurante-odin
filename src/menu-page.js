function createMenuPage() {
    const content = document.createElement('div');
    content.classList.add('menu-content');
    
    const title = document.createElement('h1');
    title.textContent = 'Nuestro Menú';
    content.appendChild(title);

    // SECCIÓN ENTRADAS
    const appetizersSection = document.createElement('section');
    appetizersSection.classList.add('menu-section');
    
    const appetizersTitle = document.createElement('h2');
    appetizersTitle.textContent = 'Entradas';
    appetizersSection.appendChild(appetizersTitle);

    const appetizer1 = createMenuItem(
        'Tartar de Atún Rojo',
        'Atún rojo de almadraba, aguacate, wasabi y salsa ponzu',
        '24'
    );

    const appetizer2 = createMenuItem(
        'Foie Gras de la Casa',
        'Terrina de foie gras con reducción de Oporto y pan brioche',
        '28'
    );

    const appetizer3 = createMenuItem(
        'Carpaccio de Setas',
        'Setas silvestres con parmesano, rúcula y trufa negra',
        '19'
    );

    appetizersSection.appendChild(appetizer1);
    appetizersSection.appendChild(appetizer2);
    appetizersSection.appendChild(appetizer3);

    // SECCIÓN PLATOS PRINCIPALES
    const mainsSection = document.createElement('section');
    mainsSection.classList.add('menu-section');
    
    const mainsTitle = document.createElement('h2');
    mainsTitle.textContent = 'Platos Principales';
    mainsSection.appendChild(mainsTitle);

    const main1 = createMenuItem(
        'Corte Aura',
        'Corte premium madurado 28 días con sales ahumadas y verduras asadas',
        '42'
    );

    const main2 = createMenuItem(
        'Bacalao Negro',
        'Bacalao confitado con piel crujiente y emulsión cítrica',
        '36'
    );

    const main3 = createMenuItem(
        'Risotto de Azafrán',
        'Arborio cremoso con azafrán de La Mancha y parmesano 24 meses',
        '26'
    );

    mainsSection.appendChild(main1);
    mainsSection.appendChild(main2);
    mainsSection.appendChild(main3);

    // SECCIÓN POSTRES
    const dessertsSection = document.createElement('section');
    dessertsSection.classList.add('menu-section');
    
    const dessertsTitle = document.createElement('h2');
    dessertsTitle.textContent = 'Postres';
    dessertsSection.appendChild(dessertsTitle);

    const dessert1 = createMenuItem(
        'Texturas de Chocolate',
        'Mousse, crujiente y helado de chocolate 70% Venezuela',
        '14'
    );

    const dessert2 = createMenuItem(
        'Torrija Líquida',
        'Torrija de brioche con helado de vainilla de Madagascar',
        '12'
    );

    dessertsSection.appendChild(dessert1);
    dessertsSection.appendChild(dessert2);

    // AÑADIR TODAS LAS SECCIONES
    content.appendChild(appetizersSection);
    content.appendChild(mainsSection);
    content.appendChild(dessertsSection);

    return content;
}

// FUNCIÓN AUXILIAR PARA CREAR ITEMS DEL MENÚ
function createMenuItem(name, description, price) {
    const menuItem = document.createElement('div');
    menuItem.classList.add('menu-item');
    
    menuItem.innerHTML = `
        <div class="item-header">
            <h3 class="item-name">${name}</h3>
            <span class="item-price">${price}€</span>
        </div>
        <p class="item-description">${description}</p>
    `;
    
    return menuItem;
}

export default createMenuPage;