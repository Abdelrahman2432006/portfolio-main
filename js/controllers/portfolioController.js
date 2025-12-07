class PortfolioController {
    constructor(model, view) {
        this.model = model;
        this.view = view;
        this.currentSection = 'home';
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadInitialData();
        this.setupSmoothScrolling();
        this.setupMobileMenu();
    }
    
    setupEventListeners() {
        document.addEventListener('DOMContentLoaded', () => {
            this.view.render();
        });
        
        window.addEventListener('scroll', () => {
            this.handleScroll();
        });
        
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            this.handleContactForm(e);
        });
    }
    
    loadInitialData() {
        const projects = this.model.getProjects();
        const skills = this.model.getSkills();
        const contactInfo = this.model.getContactInfo();
        
        this.view.updateProjects(projects);
        this.view.updateSkills(skills);
        this.view.updateContactInfo(contactInfo);
    }
    
    setupSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    this.currentSection = anchor.getAttribute('href').substring(1);
                    this.view.updateActiveNavItem(this.currentSection);
                }
            });
        });
    }
    
    setupMobileMenu() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    handleScroll() {
        const sections = ['home', 'about', 'projects', 'contact'];
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const element = document.getElementById(section);
            if (element) {
                const offsetTop = element.offsetTop;
                const height = element.offsetHeight;
                
                if (scrollPosition >= offsetTop && scrollPosition < offsetTop + height) {
                    this.currentSection = section;
                    this.view.updateActiveNavItem(section);
                }
            }
        });
        
        this.view.updateNavbarOnScroll();
    }
    
    handleContactForm(e) {
        e.preventDefault();
        const formData = new FormData(e.target);
        const contactData = {
            name: formData.get('name'),
            email: formData.get('email'),
            message: formData.get('message')
        };
        
        this.view.showMessage('Message sent successfully!', 'success');
        e.target.reset();
    }
}
