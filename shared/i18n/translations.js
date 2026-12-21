function deepFreeze(obj) {
  if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
    Object.freeze(obj);
    Object.values(obj).forEach(deepFreeze);
  }
  return obj;
}

export const SUPPORTED_LANGUAGES = Object.freeze(["es", "en"]);
export const DEFAULT_LANGUAGE = "es";

export const TRANSLATIONS = deepFreeze({
  es: {
    nav: {
      ariaLabel: "Navegación principal",
      tabs: {
        home: "Home",
        about: "About",
        jobs: "Jobs",
      },
      contact: "Contacto",
      backAria: "Volver",
      audioMute: "Silenciar música",
      audioPlay: "Activar música",
      langSwitchAria: "Cambiar idioma a inglés",
    },
    home: {
      greeting: "Hola, soy Saulo!",
      role: "Desarrollador Full-Stack",
      degreeBadge: "Técnico Universitario en Programación",
    },
    about: {
      heading: "Sobre mí",
      bio: {
        lead: "Soy Técnico Universitario en Programación y desarrollador Full-Stack con un fuerte foco en Frontend.",
        body: "Disfruto construir interfaces modernas y fluidas con React, Next.js, Angular y React Native, respaldadas por backends sólidos en Node.js, NestJS y Python. Me importa tanto el código limpio y la buena arquitectura como crear un recorrido visualmente placentero para quienes usan cada aplicación.",
        punchline:
          "Pero dejemos de hablar de mí y conozcamos un poco más sobre... mí.",
      },
      education: {
        sectionLabel: "Formación Académica",
        degree: "Técnico Universitario en Programación",
        institution: "Universidad Tecnológica Nacional (UTN)",
        location: "Argentina",
        year: "2026",
        highlights: [
          "Desarrollo Full-Stack & POO",
          "Bases de Datos SQL y NoSQL",
          "Patrones de Diseño, UML & Testing E2E",
        ],
      },
      hobbies: {
        eyebrow: "Un poco más sobre mí",
        title: "Cosas que me apasionan",
        items: {
          movies: {
            title: "¿Pelis, Series...?",
            description:
              "Me gusta mucho ver películas, ¿y a quién no?. Aunque soy más de películas clásicas, no importa lo malas que puedan llegar a ser. Y como pueden ver, Studio Ghibli me trae muchas alegrías",
          },
          "music-writing": {
            title: "Tesoros ocultos!",
            description:
              "La música y la escritura ocupan una gran parte de mi vida, me gusta buscar nueva música, descubrir nuevos artistas y estilos extraños. En cuanto a la escritura, suelo usarla como una forma de transmitir las cosas que pasan por mi cabeza, a veces se muestra a alguien, a veces queda para uno.",
          },
          reading: {
            title: "Nuevos mundos",
            description:
              "Libros de ciencia ficción. Ese tipo de libros son los que me gustan. Si digo que te transportan a mundos inexistentes sería un cliché, pero algunos lo hacen... Quiero decir, tu mente, no tu cuerpo físico.",
          },
          programming: {
            title: "Alquimia tecnológica",
            description:
              "Programación!, la magia que ocurre detrás de mi teléfono celular, el santo grial de la tecnología, el... sí, sí, sí, ya se entendió. Me gusta la programación.",
          },
        },
      },
      cv: {
        url: "/cv/Saulo_Fernandez_CV_ES.pdf",
        callout: "Kiki tiene mi CV, ¡atrapala!",
        ariaLabel: "Descargar CV de Saulo Fernández",
        kikiAlt: "Kiki llevando el CV",
        directButton: "¿Vuela muy rápido? Abrí el CV directo",
      },
    },
    works: {
      heroTitle: "Mis Trabajos!",
      heroAlt: "Mis Trabajos",
      heroBadge: "Experiencia con Código",
      skillsIntro: {
        heading: "¿Qué sé hacer?",
        description:
          "Empecé combinando el diseño gráfico con la programación en 2019 y hoy, como Técnico Universitario en Programación, me enfoco en construir interfaces modernas y aplicaciones full-stack escalables y fáciles de mantener.",
      },
      skillPillars: {
        "frontend-mobile": {
          title: "Frontend & Mobile",
          badge: "Foco principal",
          description:
            "Interfaces modernas, responsivas y centradas en la experiencia de usuario para web y mobile.",
          skills: [
            "React",
            "Next.js",
            "Angular",
            "TypeScript",
            "Tailwind CSS",
            "React Native / Expo",
          ],
        },
        "backend-apis": {
          title: "Backend & APIs",
          description:
            "Diseño y desarrollo de APIs REST escalables, autenticación, validaciones y arquitectura modular.",
          skills: ["Node.js", "NestJS", "Express", "Python", "APIs REST"],
        },
        databases: {
          title: "Bases de Datos",
          description:
            "Modelado relacional y documental, consultas complejas, agregaciones y optimización.",
          skills: ["MySQL (SQL)", "MongoDB (NoSQL)", "Agregaciones"],
        },
        "engineering-quality": {
          title: "Ingeniería & Calidad",
          description:
            "Bases sólidas de ingeniería para escribir código limpio, predecible y testeable.",
          skills: [
            "POO (TypeScript)",
            "Patrones de Diseño",
            "UML",
            "Testing E2E (Playwright)",
            "Git",
            "Metodologías Ágiles",
          ],
        },
      },
      list: {
        heading: "Algunos Trabajos",
        cinemaPrefix: "¿Podríamos decir que...",
        cinemaBold: "es cine",
        cinemaSuffix: "?",
        viewProject: "Ver proyecto",
        openDetailAria: "Abrir detalle de",
        viewSlideAria: "Ver diapositiva",
        slidesAria: "Diapositivas de trabajos",
        viewWorkAria: "Ver",
        leaderLabel: "INICIO · 35MM",
        trailerLabel: "FIN · 35MM",
        loadingReelLabel: "CARGANDO ROLLO...",
        loadingAria: "Cargando trabajos",
        errorText: "No se pudieron cargar los trabajos en este momento.",
        retry: "Reintentar",
        emptyText: "Todavía no hay trabajos para mostrar.",
      },
      modal: {
        imageUnavailable: "Imagen no disponible",
        technologiesAria: "Tecnologías utilizadas",
        visitProject: "Ir a ver",
      },
      detail: {
        loading: "Cargando",
        errorText: "No se pudo cargar este trabajo en este momento.",
        notFound: "Trabajo no encontrado",
        backToJobs: "Volver a Trabajos",
        backToJobsInline: "Volver a trabajos",
      },
      baron: {
        imgAlt: "Haru y el Barón conversando",
        haruFirst: "¿Realmente hiciste todo esto por vos mismo?",
        baronReply:
          "Por supuesto, no soy sólo un gato que se lame la entrepierna... ¿StackOverflow cuenta como ayuda?",
        haruSecond: "¿Qué es StackOverflow?",
      },
    },
    contact: {
      scrollHint: "Scrolleá para entrar ↓",
      title: "Contacto!",
      imgAlt: "Contacto",
      subtitle: "Escribime o encontrame por acá",
    },
  },
  en: {
    nav: {
      ariaLabel: "Main navigation",
      tabs: {
        home: "Home",
        about: "About",
        jobs: "Jobs",
      },
      contact: "Contact",
      backAria: "Go back",
      audioMute: "Mute music",
      audioPlay: "Play music",
      langSwitchAria: "Switch language to Spanish",
    },
    home: {
      greeting: "Hi, I'm Saulo!",
      role: "Full-Stack Developer",
      degreeBadge: "University Programming Technician",
    },
    about: {
      heading: "About me",
      bio: {
        lead: "I'm a University Programming Technician and Full-Stack Developer with a strong focus on Frontend.",
        body: "I enjoy building modern, fluid interfaces with React, Next.js, Angular, and React Native, backed by solid backends in Node.js, NestJS, and Python. I care as much about clean code and good architecture as crafting a visually pleasing journey for everyone who uses each app.",
        punchline:
          "But enough about me—let's get to know a little more about... me.",
      },
      education: {
        sectionLabel: "Education",
        degree: "University Programming Technician",
        institution: "National Technological University (UTN)",
        location: "Argentina",
        year: "2026",
        highlights: [
          "Full-Stack Development & OOP",
          "SQL & NoSQL Databases",
          "Design Patterns, UML & E2E Testing",
        ],
      },
      hobbies: {
        eyebrow: "A little more about me",
        title: "Things I'm passionate about",
        items: {
          movies: {
            title: "Movies, Series...?",
            description:
              "I really enjoy watching movies—who doesn't? Though I lean more toward classic films, no matter how cheesy they might be. And as you can tell, Studio Ghibli brings me a lot of joy.",
          },
          "music-writing": {
            title: "Hidden treasures!",
            description:
              "Music and writing take up a big part of my life. I love digging for new music, discovering fresh artists and unusual styles. As for writing, I use it to put into words what's on my mind—sometimes it's shared with someone, sometimes it stays just for me.",
          },
          reading: {
            title: "New worlds",
            description:
              "Science fiction books. Those are my kind of books. Saying they transport you to nonexistent worlds would be a cliché, yet some actually do... I mean your mind, not your physical body.",
          },
          programming: {
            title: "Tech alchemy",
            description:
              "Programming! The magic happening behind my phone screen, the holy grail of technology, the... okay, okay, you get the idea. I love programming.",
          },
        },
      },
      cv: {
        url: "/cv/Saulo_Fernandez_CV_EN.pdf",
        callout: "Kiki has my Resume, catch her!",
        ariaLabel: "Download Saulo Fernández's Resume",
        kikiAlt: "Kiki carrying the resume",
        directButton: "Flying too fast? Open the Resume directly",
      },
    },
    works: {
      heroTitle: "My Work!",
      heroAlt: "My Work",
      heroBadge: "Coding Experience",
      skillsIntro: {
        heading: "What can I do?",
        description:
          "I started blending graphic design with programming in 2019, and today, as a University Programming Technician, I focus on building modern interfaces and scalable, maintainable full-stack applications.",
      },
      skillPillars: {
        "frontend-mobile": {
          title: "Frontend & Mobile",
          badge: "Main focus",
          description:
            "Modern, responsive, user-centered interfaces for web and mobile.",
          skills: [
            "React",
            "Next.js",
            "Angular",
            "TypeScript",
            "Tailwind CSS",
            "React Native / Expo",
          ],
        },
        "backend-apis": {
          title: "Backend & APIs",
          description:
            "Design and development of scalable REST APIs, authentication, validation, and modular architecture.",
          skills: ["Node.js", "NestJS", "Express", "Python", "REST APIs"],
        },
        databases: {
          title: "Databases",
          description:
            "Relational and document modeling, complex queries, aggregations, and optimization.",
          skills: ["MySQL (SQL)", "MongoDB (NoSQL)", "Aggregations"],
        },
        "engineering-quality": {
          title: "Engineering & Quality",
          description:
            "Solid engineering foundations for writing clean, predictable, and testable code.",
          skills: [
            "OOP (TypeScript)",
            "Design Patterns",
            "UML",
            "E2E Testing (Playwright)",
            "Git",
            "Agile Methodologies",
          ],
        },
      },
      list: {
        heading: "Selected Work",
        cinemaPrefix: "Could you say it's ",
        cinemaBold: "pure cinema",
        cinemaSuffix: "?",
        viewProject: "View project",
        openDetailAria: "Open details for",
        viewSlideAria: "View slide",
        slidesAria: "Project slides",
        viewWorkAria: "View",
        leaderLabel: "START · 35MM",
        trailerLabel: "END · 35MM",
        loadingReelLabel: "LOADING REEL...",
        loadingAria: "Loading projects",
        errorText: "Couldn't load the projects right now.",
        retry: "Retry",
        emptyText: "There are no projects to show yet.",
      },
      modal: {
        imageUnavailable: "Image unavailable",
        technologiesAria: "Technologies used",
        visitProject: "Visit project",
      },
      detail: {
        loading: "Loading",
        errorText: "Couldn't load this project right now.",
        notFound: "Project not found",
        backToJobs: "Back to Jobs",
        backToJobsInline: "Back to jobs",
      },
      baron: {
        imgAlt: "Haru and the Baron talking",
        haruFirst: "Did you really build all of this by yourself?",
        baronReply:
          "Of course, I'm not just a cat who licks his own crotch... Does StackOverflow count as help?",
        haruSecond: "What's StackOverflow?",
      },
    },
    contact: {
      scrollHint: "Scroll to enter ↓",
      title: "Contact!",
      imgAlt: "Contact",
      subtitle: "Drop me a line or find me here",
    },
  },
});
