class PortfolioView {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
    }
    
    render() {
        this.addAnimations();
        this.setupIntersectionObserver();
    }
    
    updateProjects(projects) {
        const projectsGrid = document.querySelector('.projects-grid');
        if (!projectsGrid) return;
        
        projectsGrid.innerHTML = projects.map(project => {
            // لو الصورة مسار (png/jpg/webp) → نعرضها كـ <img>
            const isImage = project.image.endsWith('.png') || project.image.endsWith('.jpg') || project.image.endsWith('.jpeg') || project.image.endsWith('.webp');
            
            const projectMedia = isImage 
                ? `<img src="${project.image}" alt="${project.title}">` 
                : `<i class="${project.image}"></i>`;
            
            return `
                <div class="project-card">
                    <div class="project-image">
                        ${projectMedia}
                    </div>
                
                    <div class="project-content">
                        <h3>${project.title}</h3>
                        <p>${project.description}</p>
                        <div class="project-tech">
                            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                        </div>
                            <div class="project-links">
    <a href="${project.link}" target="_blank" class="btn btn-small">View Project</a>
    <button class="btn btn-small btn-secondary" onclick="openImageModal('${project.id}')">View Images</button>
</div>

                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    updateSkills(skills) {
        const skillsContainer = document.querySelector('.skills');
        if (!skillsContainer) return;
        
        skillsContainer.innerHTML = skills.map(skill => `
            <div class="skill-item">
                <i class="${skill.icon}"></i>
                <span>${skill.name}</span>
            </div>
        `).join('');
    }
    
    updateContactInfo(contactInfo) {
        const contactMethods = document.querySelectorAll('.contact-method span');
        if (contactMethods.length >= 4) {
            contactMethods[0].textContent = contactInfo.email;
            contactMethods[1].textContent = contactInfo.github;
            contactMethods[2].textContent = contactInfo.linkedin;
            contactMethods[3].textContent = contactInfo.phone;
        }
    }
    
    updateActiveNavItem(section) {
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${section}`) {
                link.classList.add('active');
            }
        });
    }
    
    updateNavbarOnScroll() {
        if (window.scrollY > 100) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
    }
    
    addAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        document.querySelectorAll('.section-title, .project-card, .skill-item').forEach(el => {
            observer.observe(el);
        });
    }
    
    setupIntersectionObserver() {
        const sections = document.querySelectorAll('section');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, { threshold: 0.1 });
        
        sections.forEach(section => {
            observer.observe(section);
        });
    }
    
    showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message message-${type}`;
        messageDiv.textContent = message;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            messageDiv.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(messageDiv);
            }, 300);
        }, 3000);
    }
}
