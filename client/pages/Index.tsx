import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="border-b border-border sticky top-0 bg-white dark:bg-card shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-primary">Manjeet Kumar</h1>
          <nav className="hidden sm:flex gap-6">
            <a href="#summary" className="text-sm hover:text-primary transition-colors">
              About
            </a>
            <a href="#experience" className="text-sm hover:text-primary transition-colors">
              Experience
            </a>
            <a href="#projects" className="text-sm hover:text-primary transition-colors">
              Projects
            </a>
            <a href="#skills" className="text-sm hover:text-primary transition-colors">
              Skills
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="mb-12">
          <div className="text-center mb-6">
            <h2 className="text-5xl font-bold text-foreground mb-2">Manjeet Kumar</h2>
            <p className="text-xl text-muted-foreground mb-4">
              Java Backend Developer | Full-Stack Software Engineer
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin size={16} />
                <span>Noida sector 15</span>
              </div>
              <div className="flex items-center gap-1">
                <Mail size={16} />
                <a href="mailto:manjeet841401@gmail.com" className="hover:text-primary">
                  manjeet841401@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-1">
                <Phone size={16} />
                <a href="tel:7004704892" className="hover:text-primary">
                  7004704892
                </a>
              </div>
            </div>
            <div className="flex justify-center gap-4 mt-4">
              <a
                href="https://linkedin.com/in/manjeet-yadav8544"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/Manjeet011"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
          </div>
        </section>

        {/* Professional Summary */}
        <section id="summary" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b-2 border-primary pb-2">
            Professional Summary
          </h2>
          <p className="text-base text-foreground leading-relaxed">
            Java Backend Developer with 8+ months of hands-on experience at Misha Infotech, specializing in
            Spring Boot, Hibernate, RESTful APIs, and MySQL. Contributed to production projects like
            NutraConnect and AQMS 2.0, delivering scalable and efficient backend solutions. Strong foundation
            in Core Java, Data Structures, and Database Management, with additional experience building
            responsive UIs using React.
          </p>
        </section>

        {/* Education */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b-2 border-primary pb-2">
            Education
          </h2>
          <div className="space-y-4">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex justify-between items-start gap-4 mb-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    B.Tech in Computer Science and Engineering
                  </h3>
                  <p className="text-primary font-medium">Motihari College of Engineering, Motihari</p>
                </div>
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  2020 – 2024
                </span>
              </div>
              <div className="flex gap-6 text-sm text-muted-foreground">
                <span>CGPA: 8.1/10.0</span>
                <span>Bihar Engineering University, Patna</span>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b-2 border-primary pb-2">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Core Concepts</h4>
              <p className="text-sm text-foreground">
                Inheritance, Polymorphism, Abstraction, Encapsulation, Collection Framework, Exception
                Handling, Multithreading, DSA (Array, LinkedList)
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Backend</h4>
              <p className="text-sm text-foreground">
                Spring Security (Role-Based Authentication), SQL, Spring MVC, REST APIs, JPA, Hibernate,
                JDBC
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Frontend</h4>
              <p className="text-sm text-foreground">HTML, CSS, JavaScript, React.js</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Tools & Platforms</h4>
              <p className="text-sm text-foreground">
                IntelliJ IDEA, Postman, Eclipse, VS Code, MySQL Database
              </p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Database</h4>
              <p className="text-sm text-foreground">MySQL</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-6">
              <h4 className="font-semibold text-foreground mb-3">Programming Languages</h4>
              <p className="text-sm text-foreground">C, C++, Java</p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b-2 border-primary pb-2">
            Experience
          </h2>
          <div className="space-y-6">
            {/* Current Role */}
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start gap-4 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Java Developer</h3>
                  <p className="text-primary font-medium">Misha Infotech</p>
                </div>
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  January 2024 – Present
                </span>
              </div>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Developing backend modules like User Authentication using Spring Boot and MySQL.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Integrating RESTful APIs and optimizing application performance through testing and
                    debugging.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Collaborating with team members to deliver scalable, efficient Java-based solutions.
                  </span>
                </li>
              </ul>
            </div>

            {/* Trainee Role */}
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start gap-4 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Java Trainee</h3>
                  <p className="text-primary font-medium">QSpiders</p>
                </div>
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  Sept 2024 – January 2025
                </span>
              </div>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Trained in Core and Advanced Java, including JDBC, Servlets, and JSP.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Applied OOP concepts in mini-projects, building a foundation for enterprise Java development.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-12 scroll-mt-20">
          <h2 className="text-2xl font-bold text-foreground mb-4 border-b-2 border-primary pb-2">
            Projects
          </h2>
          <div className="space-y-6">
            {/* AQMS Project */}
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start gap-4 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">AQMS – Smart Queue Management System</h3>
                  <p className="text-primary font-medium">Spring Boot Developer</p>
                </div>
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  July 2024 – Present
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Technologies: Spring Boot, MySQL, React, HTML, CSS
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Engineered AQMS, a smart queue management system to reduce waiting times and improve service efficiency.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Designed and implemented a token generation module that dynamically assigns counters based on user
                    priority and worked on Organization Module.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Developed and integrated real-time waiting time prediction and display for each user.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Streamlined service handling for three user roles — Senior Citizen, Special Authority, General User.
                  </span>
                </li>
              </ul>
            </div>

            {/* NutraConnect Project */}
            <div className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start gap-4 mb-3">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">NutraConnect Platform</h3>
                  <p className="text-primary font-medium">Spring Boot Developer</p>
                </div>
                <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">
                  June 2024 – August 2024
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Technologies: Spring Boot, MySQL, React, HTML, CSS
              </p>
              <ul className="space-y-2 text-sm text-foreground">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Developed NutraConnect, a web-based platform connecting users with natural cosmetic product
                    manufacturers.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Implemented a middleware layer to manage order routing, product tracking, and status updates
                    efficiently.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Built admin functionalities for adding/managing organizers and optimized organizer product management.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>
                    Facilitated seamless communication between users, organizers, and the admin through MVC architecture.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="mt-16 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground mb-4">
            Looking for a dedicated Java Backend Developer? Let's connect!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:manjeet841401@gmail.com"
              className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              Get in Touch
            </a>
            <a
              href="https://github.com/Manjeet011"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 border border-primary text-primary rounded-lg font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              View GitHub
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8 mt-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Manjeet Kumar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
