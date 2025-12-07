class PortfolioModel {
    constructor() {
      this.projects = [
    {
        id: 'fanny',
        title: 'Fanny',
        description:'<p>Full-stack mobile application connecting customers with skilled artisans (carpenters, electricians, plumbers). Features professional profiles, service booking, order management, authentication, favorites, and real-time notifications.</p>
,
        technologies: ['Flutter', 'GetX', 'Dart', 'RESTful API', 'Authentication', 'Real-time Notifications'],
        image: 'fanny-project-1.jpg',
        link: 'https://github.com/omar7amed/FANNY-Flutter-APP'
    },
    {
        id: 'friuets',
        title: 'Friuets',
        description: 'A fruit shop mobile application UI/UX design implementation from Figma using Flutter...',
        technologies: ['Flutter', 'GetX', 'Dart', 'UI/UX Design', 'Figma', 'Frontend Only', 'Responsive Design'],
        image: 'fas fa-apple-alt', // أيقونة
        link: '#'
    },
    {
        id: 'metro',
        title: 'Cairo Metro Navigator',
        description: 'Smart metro navigation system that calculates the shortest path between stations...',
        technologies: ['Dart', 'Algorithms', 'Graph Theory', 'Shortest Path', 'Flutter UI'],
        image: 'metro.jpeg',
        link: 'https://github.com/Abdelrahman2432006/Cairo-Metro-Navigator'
    }
];

        this.skills = [
            { name: 'Flutter', icon: 'fab fa-flutter' },
            { name: 'Dart', icon: 'fas fa-code' },
            { name: 'GetX', icon: 'fas fa-layer-group' },
            { name: 'Provider', icon: 'fas fa-box' },
            { name: 'State Management', icon: 'fas fa-sync' },
            { name: 'Firebase', icon: 'fas fa-fire' },
            { name: 'Supabase', icon: 'fas fa-database' },
            { name: 'Hive', icon: 'fas fa-hdd' },
            { name: 'SQL', icon: 'fas fa-database' },
            { name: 'Figma', icon: 'fab fa-figma' },
            { name: 'UI/UX Design', icon: 'fas fa-paint-brush' },
            { name: 'OOP', icon: 'fas fa-cube' },
            { name: 'MVC Pattern', icon: 'fas fa-sitemap' },
                        { name: 'Java', icon: 'fab fa-java' },
                                    { name: 'C++', icon: 'fas fa-cogs' },


        ];
        
        this.contactInfo = {
            email: 'bodymohamedmohamed7@gmail.com',
            github: 'github.com/Abdelrahman2432006',
            linkedin: 'linkedin.com/in/abdelrahman-mohamed-body243',
            phone: '01009562345'
        };
        
        this.aboutText = {
            title: 'Computer Science Student & Flutter Developer',
            paragraph1: 'I\'m Abdelrahman Mohamed, a passionate software developer with a strong interest in technology and problem-solving. I specialize in building cross-platform mobile applications using Flutter & Dart, focusing on clean code, smooth performance, and user-friendly design.',
            paragraph2: 'I\'m also expanding my knowledge in C++ and system development. My goal is to continuously grow my skills and contribute to impactful projects that make technology simpler and more accessible.'
        };
    }
    
    getProjects() {
        return this.projects;
    }
    
    getSkills() {
        return this.skills;
    }
    
    getContactInfo() {
        return this.contactInfo;
    }
    
    getAboutText() {
        return this.aboutText;
    }
}
