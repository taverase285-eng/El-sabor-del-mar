class ScrollAnimator extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: 'open' });
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: block;
          }
          .animated-element {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
          }
          .animated-element.visible {
            opacity: 1;
            transform: translateY(0);
          }
        </style>
        <slot></slot>
      `;
    }
  
    connectedCallback() {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });
  
      this.initAnimations();
    }
  
    initAnimations() {
      const elements = Array.from(this.children).map(child => {
        const wrapper = document.createElement('div');
        wrapper.className = 'animated-element';
        wrapper.innerHTML = child.outerHTML;
        return wrapper;
      });
  
      this.innerHTML = '';
      elements.forEach(el => {
        this.appendChild(el);
        this.observer.observe(el);
      });
    }
  
    disconnectedCallback() {
      if (this.observer) {
        this.observer.disconnect();
      }
    }
  }
  
  customElements.define('scroll-animator', ScrollAnimator);