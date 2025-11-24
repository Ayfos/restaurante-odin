function createContactPage() {
    const content = document.createElement('div');
    content.classList.add('contact-content');

    const title = document.createElement('h1');
    title.textContent = 'Contacto';
    content.appendChild(title);

    // INFORMACIÓN DE CONTACTO
    const contactInfo = document.createElement('section');
    contactInfo.classList.add('contact-info');

    contactInfo.innerHTML = `
        <div class="contact-item">
            <h3>📍 Dirección</h3>
            <p>Paseo de la Castellana, 89<br>28046 Madrid</p>
        </div>
        <div class="contact-item">
            <h3>📞 Teléfonos</h3>
            <p>Reservas: +34 91 123 45 67<br>Administración: +34 91 123 45 68</p>
        </div>
        <div class="contact-item">
            <h3>✉️ Email</h3>
            <p>reservas@auragrill.com<br>info@auragrill.com</p>
        </div>
        <div class="contact-item">
            <h3>🕒 Horarios</h3>
            <p>Lunes a Domingo<br>13:00 - 23:00 hrs</p>
        </div>
    `;

    // FORMULARIO DE CONTACTO
    const contactForm = document.createElement('section');
    contactForm.classList.add('contact-form');

    const formTitle = document.createElement('h2');
    formTitle.textContent = 'Reserva tu Mesa';

    const form = document.createElement('form');
    form.innerHTML = `
<div class="form-row">
    <div class="form-group">
    <input type="text" placeholder="Nombre completo" required>
    </div>
    <div class="form-group">
    <input type="email" placeholder="Email" required>
    </div>
</div>
<div class="form-row">
    <div class="form-group">
    <input type="tel" placeholder="Teléfono">
    </div>
    <div class="form-group">
    <input type="date" placeholder="Fecha" required>
    </div>
</div>
<div class="form-row">
    <div class="form-group">
    <input type="time" placeholder="Hora" required>
    </div>
    <div class="form-group">
    <input type="number" placeholder="Número de personas" min="1" max="20">
    </div>
</div>
<div class="form-group">
    <textarea placeholder="Mensaje adicional (alergias, celebración especial, etc.)" rows="4"></textarea>
</div>
<button type="submit">Reservar Mesa</button>
`;
    contactForm.appendChild(formTitle);
    contactForm.appendChild(form);

    content.appendChild(contactInfo);
    content.appendChild(contactForm);

    return content;
}

export default createContactPage;