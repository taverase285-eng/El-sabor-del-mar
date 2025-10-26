class CustomNavbar extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.render();
      this.setupEventListeners();
    }
  
    render() {
      this.shadowRoot.innerHTML = `
        <style>
          nav {
            background: rgba(15, 23, 42, 0.95);
            backdrop-filter: blur(10px);
            padding: 1.5rem 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: fixed;
            width: 100%;
            top: 0;
            left: 0;
            z-index: 1000;
            transition: all 0.3s ease;
            box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);
          }
          
          nav.scrolled {
            padding: 1rem 2rem;
            background: rgba(15, 23, 42, 0.98);
          }
          
          .logo {
            color: white;
            font-family: 'Playfair Display', serif;
            font-size: 1.5rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            text-decoration: none;
            transition: all 0.3s ease;
          }
          
          .logo-icon {
            margin-right: 0.75rem;
            color: var(--secondary);
          }
          
          .nav-links {
            display: flex;
            gap: 2rem;
            list-style: none;
            margin: 0;
            padding: 0;
            align-items: center;
          }
          
          .nav-links a {
            color: white;
            text-decoration: none;
            font-weight: 500;
            position: relative;
            transition: all 0.3s ease;
            padding: 0.5rem 0;
          }
          
          .nav-links a:hover {
            color: var(--secondary);
          }
          
          .nav-links a:after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: 0;
            left: 0;
            background-color: var(--secondary);
            transition: width 0.3s ease;
          }
          
          .nav-links a:hover:after {
            width: 100%;
          }
          
          .reservation-btn {
            background: var(--secondary);
            color: white;
            padding: 0.75rem 2rem;
            border-radius: 9999px;
            font-weight: 600;
            transition: all 0.3s ease;
            margin-left: 2rem;
            text-decoration: none;
            display: inline-block;
          }
          
          .reservation-btn:hover {
            background: #d97706;
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(245, 158, 11, 0.3);
          }
          
          .mobile-menu-button {
            display: none;
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            font-size: 1.5rem;
            z-index: 1001;
          }
          
          #mobile-menu {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100vh;
            background: rgba(15, 23, 42, 0.98);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.5s ease;
            pointer-events: none;
            z-index: 1000;
          }
          
          #mobile-menu.active {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }
          
          #mobile-menu ul {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 2rem;
            text-align: center;
          }
          
          #mobile-menu a {
            color: white;
            text-decoration: none;
            font-size: 1.5rem;
            font-weight: 500;
            transition: color 0.3s ease;
          }
          
          #mobile-menu a:hover {
            color: var(--secondary);
          }
          
          .mobile-reservation-btn {
            margin-top: 3rem;
            background: var(--secondary);
            color: white;
            padding: 1rem 3rem;
            border-radius: 9999px;
            font-weight: 600;
            transition: all 0.3s ease;
            text-decoration: none;
            font-size: 1.25rem;
          }
          
          .mobile-reservation-btn:hover {
            background: #d97706;
            transform: translateY(-2px);
          }
          
          .close-menu-btn {
            position: absolute;
            top: 2rem;
            right: 2rem;
            background: none;
            border: none;
            color: white;
            font-size: 2rem;
            cursor: pointer;
          }
          
          @media (max-width: 1024px) {
            .nav-links, .reservation-btn {
              display: none;
            }
            
            .mobile-menu-button {
              display: block;
            }
          }
        </style>
        <nav>
          <a href="/" class="logo">
            <i class="fas fa-anchor logo-icon"></i>
            El Sabor del Mar
          </a>
          <ul class="nav-links">
            <li><a href="/">Inicio</a></li>
            <li><a href="#about">Nosotros</a></li>
            <li><a href="menu.html">Menú</a></li>
            <li><a href="galeria.html">Galería</a></li>
            <li><a href="#reservas">Reservas</a></li>
            <li><a href="#contacto">Contacto</a></li>
            <li><a href="#reservas" class="reservation-btn">Reservar</a></li>
          </ul>
          <button class="mobile-menu-button" aria-label="Toggle menu">
            <i class="fas fa-bars"></i>
          </button>
        </nav>
        <div id="mobile-menu">
          <button class="close-menu-btn">
            <i class="fas fa-times"></i>
          </button>
          <ul>
            <li><a href="/">Inicio</a></li>
            <li><a href="#about">Nosotros</a></li>
            <li><a href="menu.html">Menú</a></li>
            <li><a href="galeria.html">Galería</a></li>
            <li><a href="#reservas">Reservas</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
          <a href="#reservas" class="mobile-reservation-btn">Reservar Mesa</a>
        </div>
      `;
    }
  
    setupEventListeners() {
      // Toggle mobile menu
      this.shadowRoot.querySelector('.mobile-menu-button').addEventListener('click', () => {
        this.toggleMobileMenu();
      });
  
      // Close mobile menu
      this.shadowRoot.querySelector('.close-menu-btn').addEventListener('click', () => {
        this.toggleMobileMenu(false);
      });
  
      // Close menu when clicking on links
      this.shadowRoot.querySelectorAll('#mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
          this.toggleMobileMenu(false);
        });
      });
  
      // Handle scroll effect
      window.addEventListener('scroll', () => {
        const nav = this.shadowRoot.querySelector('nav');
        if (window.scrollY > 100) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      });
    }
  
    toggleMobileMenu(show = null) {
      const menu = this.shadowRoot.getElementById('mobile-menu');
      const body = document.body;
      
      if (show === null) {
        menu.classList.toggle('active');
        body.classList.toggle('overflow-hidden');
      } else {
        menu.classList.toggle('active', show);
        body.classList.toggle('overflow-hidden', show);
      }
    }
  }
  
  customElements.define('custom-navbar', CustomNavbar);