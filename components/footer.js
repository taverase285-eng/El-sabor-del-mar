class CustomFooter extends HTMLElement {
    connectedCallback() {
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `
        <style>
          footer {
            background: #0a192f;
            color: white;
            padding: 4rem 2rem;
          }
          .footer-container {
            max-width: 1200px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 2rem;
          }
          .footer-logo {
            font-family: 'Playfair Display', serif;
            font-size: 1.5rem;
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
          }
          .footer-logo-icon {
            margin-right: 0.5rem;
            color: #f59e0b;
          }
          .footer-about {
            margin-bottom: 1rem;
            color: #cbd5e1;
            line-height: 1.6;
          }
          .footer-heading {
            font-size: 1.25rem;
            margin-bottom: 1.5rem;
            position: relative;
            display: inline-block;
          }
          .footer-heading:after {
            content: '';
            position: absolute;
            width: 50px;
            height: 2px;
            bottom: -8px;
            left: 0;
            background-color: #f59e0b;
          }
          .footer-links {
            list-style: none;
            padding: 0;
            margin: 0;
          }
          .footer-links li {
            margin-bottom: 0.75rem;
          }
          .footer-links a {
            color: #cbd5e1;
            text-decoration: none;
            transition: color 0.3s ease;
          }
          .footer-links a:hover {
            color: #f59e0b;
          }
          .contact-info {
            color: #cbd5e1;
          }
          .contact-info p {
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
          }
          .contact-info i {
            margin-right: 0.5rem;
            color: #f59e0b;
          }
          .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 1.5rem;
          }
          .social-links a {
            color: white;
            background: #1e293b;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
          }
          .social-links a:hover {
            background: #f59e0b;
            transform: translateY(-3px);
          }
          .copyright {
            text-align: center;
            margin-top: 3rem;
            padding-top: 2rem;
            border-top: 1px solid #1e293b;
            color: #94a3b8;
          }
          @media (max-width: 640px) {
            .footer-container {
              grid-template-columns: 1fr;
            }
          }
        </style>
        <footer>
          <div class="footer-container">
            <div>
              <div class="footer-logo">
                <i data-feather="anchor" class="footer-logo-icon"></i>
                El Sabor del Mar
              </div>
              <p class="footer-about">
                Restaurante especializado en comida marina con los sabores más auténticos del Caribe. Ubicados frente al mar en Boca Chica, República Dominicana.
              </p>
              <div class="social-links">
                <a href="#" aria-label="Facebook"><i data-feather="facebook"></i></a>
                <a href="#" aria-label="Instagram"><i data-feather="instagram"></i></a>
                <a href="#" aria-label="Twitter"><i data-feather="twitter"></i></a>
                <a href="#" aria-label="WhatsApp"><i data-feather="phone"></i></a>
              </div>
            </div>
            <div>
              <h3 class="footer-heading">Enlaces Rápidos</h3>
              <ul class="footer-links">
                <li><a href="/">Inicio</a></li>
                <li><a href="#about">Sobre Nosotros</a></li>
                <li><a href="#menu">Nuestro Menú</a></li>
                <li><a href="#reservas">Reservaciones</a></li>
                <li><a href="#contacto">Contáctenos</a></li>
              </ul>
            </div>
            <div>
              <h3 class="footer-heading">Horario</h3>
              <ul class="footer-links">
                <li>Lunes - Viernes: 11AM - 10PM</li>
                <li>Sábado - Domingo: 10AM - 11PM</li>
                <li>Domingo: 10AM - 10PM</li>
              </ul>
            </div>
            <div>
              <h3 class="footer-heading">Contacto</h3>
              <div class="contact-info">
                <p><i data-feather="map-pin"></i> Calle Principal, Boca Chica, RD</p>
                <p><i data-feather="phone"></i> +1 809-555-1234</p>
                <p><i data-feather="mail"></i> info@elsabordelmar.com</p>
              </div>
            </div>
          </div>
          <div class="copyright">
            <p>&copy; ${new Date().getFullYear()} El Sabor del Mar. Todos los derechos reservados.</p>
          </div>
        </footer>
      `;
    }
  }
  customElements.define('custom-footer', CustomFooter);