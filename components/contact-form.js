class ContactForm extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.render();
    }
  
    render() {
      this.shadowRoot.innerHTML = `
        <style>
          form {
            max-width: 600px;
            margin: 0 auto;
            padding: 2rem;
            background: white;
            border-radius: 0.5rem;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          }
          .form-group {
            margin-bottom: 1.5rem;
          }
          label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 500;
          }
          input, textarea {
            width: 100%;
            padding: 0.75rem;
            border: 1px solid #e2e8f0;
            border-radius: 0.25rem;
            font-family: inherit;
          }
          textarea {
            min-height: 150px;
            resize: vertical;
          }
          button {
            background: var(--secondary);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 0.25rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }
          button:hover {
            background: #d97706;
            transform: translateY(-2px);
          }
          .error-message {
            color: #ef4444;
            font-size: 0.875rem;
            margin-top: 0.25rem;
            display: none;
          }
        </style>
        <form id="contactForm">
          <div class="form-group">
            <label for="name">Nombre</label>
            <input type="text" id="name" name="name" required>
            <div class="error-message" id="nameError">Por favor ingrese su nombre</div>
          </div>
          <div class="form-group">
            <label for="email">Correo Electrónico</label>
            <input type="email" id="email" name="email" required>
            <div class="error-message" id="emailError">Por favor ingrese un correo válido</div>
          </div>
          <div class="form-group">
            <label for="phone">Teléfono</label>
            <input type="tel" id="phone" name="phone">
          </div>
          <div class="form-group">
            <label for="message">Mensaje</label>
            <textarea id="message" name="message" required></textarea>
            <div class="error-message" id="messageError">Por favor ingrese un mensaje</div>
          </div>
          <button type="submit">Enviar Mensaje</button>
        </form>
      `;
  
      this.setupFormValidation();
    }
  
    setupFormValidation() {
      const form = this.shadowRoot.getElementById('contactForm');
      
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
  
        // Validate name
        const name = this.shadowRoot.getElementById('name');
        const nameError = this.shadowRoot.getElementById('nameError');
        if (!name.value.trim()) {
          name.classList.add('error');
          nameError.style.display = 'block';
          isValid = false;
        } else {
          name.classList.remove('error');
          nameError.style.display = 'none';
        }
  
        // Validate email
        const email = this.shadowRoot.getElementById('email');
        const emailError = this.shadowRoot.getElementById('emailError');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
          email.classList.add('error');
          emailError.style.display = 'block';
          isValid = false;
        } else {
          email.classList.remove('error');
          emailError.style.display = 'none';
        }
  
        // Validate message
        const message = this.shadowRoot.getElementById('message');
        const messageError = this.shadowRoot.getElementById('messageError');
        if (!message.value.trim()) {
          message.classList.add('error');
          messageError.style.display = 'block';
          isValid = false;
        } else {
          message.classList.remove('error');
          messageError.style.display = 'none';
        }
  
        if (isValid) {
          const formData = new FormData(form);
          const formValues = Object.fromEntries(formData.entries());
          
          // In a real app, you would send this to your backend
          console.log('Contact form submitted:', formValues);
          alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.');
          form.reset();
        }
      });
    }
  }
  
  customElements.define('contact-form', ContactForm);