import { ResumeData } from '../types';

export const initialData: ResumeData = {
  personalInfo: { name: '', title: '', phone: '', email: '', linkedin: '', portfolio: '', address: '', driversLicense: '', photo: null },
  summary: '',
  experience: [{ id: crypto.randomUUID(), jobTitle: '', company: '', startDate: '', endDate: '', description: '' }],
  education: [{ id: crypto.randomUUID(), degree: '', institution: '', startDate: '', endDate: '' }],
  skills: '',
  languages: [{ id: crypto.randomUUID(), language: '', proficiency: '' }],
};

const ptSampleData: ResumeData = {
  personalInfo: {
    name: 'Ana Oliveira',
    title: 'Desenvolvedora Frontend Sênior',
    phone: '+55 (11) 98765-4321',
    email: 'ana.oliveira@email.com',
    linkedin: 'https://linkedin.com/in/anaoliveira-dev',
    portfolio: 'https://github.com/anaoliveira-dev',
    address: 'Rua das Flores, 123, São Paulo, SP',
    driversLicense: 'CNH Categoria B',
    photo: null,
  },
  summary: 'Desenvolvedora Frontend Sênior com mais de 8 anos de experiência na criação de interfaces de usuário responsivas e performáticas. Especialista em React, TypeScript e ecossistema moderno de JavaScript. Apaixonada por design systems, acessibilidade e por transformar ideias complexas em experiências digitais intuitivas e elegantes.',
  experience: [
    {
      id: 'exp1',
      jobTitle: 'Desenvolvedora Frontend Sênior',
      company: 'InnovateTech Solutions',
      startDate: '2020-01',
      endDate: 'Presente',
      description: '- Liderei o desenvolvimento da nova plataforma de e-commerce, resultando em um aumento de 20% na conversão de vendas.\n- Criei e mantive um design system completo com Storybook, melhorando a consistência da UI e a produtividade da equipe em 30%.\n- Otimizei a performance do core web vitals (LCP, FID, CLS), reduzindo o tempo de carregamento da página em 40%.\n- Menti e guiei desenvolvedores júnior, promovendo boas práticas de código e revisões construtivas.'
    },
    {
      id: 'exp2',
      jobTitle: 'Desenvolvedora Frontend Pleno',
      company: 'DigitalWorks Agency',
      startDate: '2017-06',
      endDate: '2019-12',
      description: '- Desenvolvi interfaces ricas e interativas para clientes de diversos setores, utilizando React e Redux.\n- Colaborei com equipes de UX/UI para traduzir wireframes e protótipos em código de alta fidelidade.\n- Implementei testes unitários e de integração com Jest e React Testing Library, garantindo a qualidade e estabilidade das aplicações.'
    }
  ],
  education: [
    { id: 'edu1', degree: 'Análise e Desenvolvimento de Sistemas', institution: 'Universidade Fictícia Brasileira', startDate: '2014-01', endDate: '2016-12' }
  ],
  skills: 'React, TypeScript, JavaScript (ES6+), Next.js, HTML5, CSS3, SASS, Styled-Components, Redux, Zustand, Jest, React Testing Library, Storybook, Figma, Git, CI/CD, Acessibilidade Web',
  languages: [
    { id: 'lang1', language: 'Português', proficiency: 'Nativo' },
    { id: 'lang2', language: 'Inglês', proficiency: 'Avançado/Fluente' }
  ]
};

const enSampleData: ResumeData = {
  personalInfo: {
    name: 'John Smith',
    title: 'Senior Frontend Developer',
    phone: '+1 (415) 555-1234',
    email: 'john.smith@email.com',
    linkedin: 'https://linkedin.com/in/johnsmith-dev',
    portfolio: 'https://github.com/johnsmith-dev',
    address: '123 Market Street, San Francisco, CA',
    driversLicense: "Full Driver's License",
    photo: null,
  },
  summary: 'Senior Frontend Developer with over 8 years of experience creating responsive and high-performance user interfaces. Specialist in React, TypeScript, and the modern JavaScript ecosystem. Passionate about design systems, accessibility, and transforming complex ideas into intuitive and elegant digital experiences.',
  experience: [
    {
      id: 'exp1',
      jobTitle: 'Senior Frontend Developer',
      company: 'InnovateTech Solutions',
      startDate: '2020-01',
      endDate: 'Present',
      description: '- Led the development of the new e-commerce platform, resulting in a 20% increase in sales conversion.\n- Created and maintained a complete design system with Storybook, improving UI consistency and team productivity by 30%.\n- Optimized core web vitals (LCP, FID, CLS), reducing page load time by 40%.\n- Mentored and guided junior developers, promoting best coding practices and constructive reviews.'
    },
    {
      id: 'exp2',
      jobTitle: 'Mid-Level Frontend Developer',
      company: 'DigitalWorks Agency',
      startDate: '2017-06',
      endDate: '2019-12',
      description: '- Developed rich and interactive interfaces for clients from various sectors using React and Redux.\n- Collaborated with UX/UI teams to translate wireframes and prototypes into high-fidelity code.\n- Implemented unit and integration tests with Jest and React Testing Library, ensuring application quality and stability.'
    }
  ],
  education: [
    { id: 'edu1', degree: 'Information Systems Analysis', institution: 'American Fictional University', startDate: '2014-01', endDate: '2016-12' }
  ],
  skills: 'React, TypeScript, JavaScript (ES6+), Next.js, HTML5, CSS3, SASS, Styled-Components, Redux, Zustand, Jest, React Testing Library, Storybook, Figma, Git, CI/CD, Web Accessibility',
  languages: [
    { id: 'lang1', language: 'English', proficiency: 'Native' },
    { id: 'lang2', language: 'Spanish', proficiency: 'Advanced' }
  ]
};

const esSampleData: ResumeData = {
  personalInfo: {
    name: 'Maria García',
    title: 'Desarrolladora Frontend Senior',
    phone: '+34 912 345 678',
    email: 'maria.garcia@email.com',
    linkedin: 'https://linkedin.com/in/mariagarcia-dev',
    portfolio: 'https://github.com/mariagarcia-dev',
    address: 'Calle de la Princesa, 25, 28008 Madrid, España',
    driversLicense: 'Permiso de Conducir B',
    photo: null,
  },
  summary: 'Desarrolladora Frontend Senior con más de 8 años de experiencia en la creación de interfaces de usuario responsivas y de alto rendimiento. Especialista en React, TypeScript y el ecosistema moderno de JavaScript. Apasionada por los sistemas de diseño, la accesibilidad y por transformar ideas complejas en experiencias digitales intuitivas y elegantes.',
  experience: [
    {
      id: 'exp1',
      jobTitle: 'Desarrolladora Frontend Senior',
      company: 'InnovateTech Solutions',
      startDate: '2020-01',
      endDate: 'Actual',
      description: '- Lideré el desarrollo de la nueva plataforma de comercio electrónico, resultando en un aumento del 20% en la conversión de ventas.\n- Creé y mantuve un sistema de diseño completo con Storybook, mejorando la consistencia de la UI y la productividad del equipo en un 30%.\n- Optimicé el rendimiento de los core web vitals (LCP, FID, CLS), reduciendo el tiempo de carga de la página en un 40%.\n- Guié y mentoricé a desarrolladores junior, promoviendo buenas prácticas de código y revisiones constructivas.'
    },
    {
      id: 'exp2',
      jobTitle: 'Desarrolladora Frontend Pleno',
      company: 'Agencia DigitalWorks',
      startDate: '2017-06',
      endDate: '2019-12',
      description: '- Desarrollé interfaces ricas e interactivas para clientes de diversos sectores, utilizando React y Redux.\n- Colaboré con equipos de UX/UI para traducir wireframes y prototipos en código de alta fidelidad.\n- Implementé pruebas unitarias y de integración con Jest y React Testing Library, garantizando la calidad y estabilidad de las aplicaciones.'
    }
  ],
  education: [
    { id: 'edu1', degree: 'Análisis y Desarrollo de Sistemas', institution: 'Universidad Ficticia Española', startDate: '2014-01', endDate: '2016-12' }
  ],
  skills: 'React, TypeScript, JavaScript (ES6+), Next.js, HTML5, CSS3, SASS, Styled-Components, Redux, Zustand, Jest, React Testing Library, Storybook, Figma, Git, CI/CD, Accesibilidad Web',
  languages: [
    { id: 'lang1', language: 'Español', proficiency: 'Nativo' },
    { id: 'lang2', language: 'Inglés', proficiency: 'Avanzado' }
  ]
};

const frSampleData: ResumeData = {
  personalInfo: {
    name: 'Sophie Dubois',
    title: 'Développeuse Frontend Senior',
    phone: '+33 1 23 45 67 89',
    email: 'sophie.dubois@email.com',
    linkedin: 'https://linkedin.com/in/sophiedubois-dev',
    portfolio: 'https://github.com/sophiedubois-dev',
    address: '20 Rue du Louvre, 75001 Paris, France',
    driversLicense: 'Permis de Conduire B',
    photo: null,
  },
  summary: 'Développeuse Frontend Senior avec plus de 8 ans d\'expérience dans la création d\'interfaces utilisateur réactives et performantes. Spécialiste de React, TypeScript et de l\'écosystème JavaScript moderne. Passionnée par les systèmes de design, l\'accessibilité et la transformation d\'idées complexes en expériences numériques intuitives et élégantes.',
  experience: [
    {
      id: 'exp1',
      jobTitle: 'Développeuse Frontend Senior',
      company: 'InnovateTech Solutions',
      startDate: '2020-01',
      endDate: 'Actuel',
      description: '- Dirigé le développement de la nouvelle plateforme e-commerce, entraînant une augmentation de 20% de la conversion des ventes.\n- Créé et maintenu un système de design complet avec Storybook, améliorant la cohérence de l\'UI et la productivité de l\'équipe de 30%.\n- Optimisé les Core Web Vitals (LCP, FID, CLS), réduisant le temps de chargement des pages de 40%.\n- Encadré et guidé des développeurs juniors, en promouvant les bonnes pratiques de codage et des revues constructives.'
    },
    {
      id: 'exp2',
      jobTitle: 'Développeuse Frontend Confirmée',
      company: 'Agence DigitalWorks',
      startDate: '2017-06',
      endDate: '2019-12',
      description: '- Développé des interfaces riches et interactives pour des clients de divers secteurs en utilisant React et Redux.\n- Collaboré avec les équipes UX/UI pour traduire les wireframes et les prototypes en code haute-fidélité.\n- Mis en œuvre des tests unitaires et d\'intégration avec Jest et React Testing Library, garantissant la qualité et la stabilité des applications.'
    }
  ],
  education: [
    { id: 'edu1', degree: 'Informatique et Développement de Logiciels', institution: 'Université Fictive Française', startDate: '2014-01', endDate: '2016-12' }
  ],
  skills: 'React, TypeScript, JavaScript (ES6+), Next.js, HTML5, CSS3, SASS, Styled-Components, Redux, Zustand, Jest, React Testing Library, Storybook, Figma, Git, CI/CD, Accessibilité Web',
  languages: [
    { id: 'lang1', language: 'Français', proficiency: 'Natif' },
    { id: 'lang2', language: 'Anglais', proficiency: 'Avancé' }
  ]
};

const deSampleData: ResumeData = {
  personalInfo: {
    name: 'Maximilian Schmidt',
    title: 'Senior Frontend-Entwickler',
    phone: '+49 30 12345678',
    email: 'maximilian.schmidt@email.de',
    linkedin: 'https://linkedin.com/in/maximilianschmidt-dev',
    portfolio: 'https://github.com/maximilianschmidt-dev',
    address: 'Unter den Linden 77, 10117 Berlin, Deutschland',
    driversLicense: 'Führerschein Klasse B',
    photo: null,
  },
  summary: 'Senior Frontend-Entwickler mit über 8 Jahren Erfahrung in der Erstellung reaktionsschneller und leistungsstarker Benutzeroberflächen. Spezialist für React, TypeScript und das moderne JavaScript-Ökosystem. Leidenschaft für Designsysteme, Barrierefreiheit und die Umsetzung komplexer Ideen in intuitive und elegante digitale Erlebnisse.',
  experience: [
    {
      id: 'exp1',
      jobTitle: 'Senior Frontend-Entwickler',
      company: 'InnovateTech Solutions',
      startDate: '2020-01',
      endDate: 'Heute',
      description: '- Leitung der Entwicklung der neuen E-Commerce-Plattform, was zu einer 20%igen Steigerung der Verkaufskonversion führte.\n- Erstellung und Pflege eines kompletten Designsystems mit Storybook, was die UI-Konsistenz und die Teamproduktivität um 30% verbesserte.\n- Optimierung der Core Web Vitals (LCP, FID, CLS), wodurch die Seitenladezeit um 40% reduziert wurde.\n- Betreuung und Anleitung von Junior-Entwicklern, Förderung bewährter Codierungspraktiken und konstruktiver Überprüfungen.'
    },
    {
      id: 'exp2',
      jobTitle: 'Frontend-Entwickler (Mid-Level)',
      company: 'DigitalWorks Agentur',
      startDate: '2017-06',
      endDate: '2019-12',
      description: '- Entwicklung reichhaltiger und interaktiver Schnittstellen für Kunden aus verschiedenen Branchen mit React und Redux.\n- Zusammenarbeit mit UX/UI-Teams, um Wireframes und Prototypen in hochpräzisen Code umzusetzen.\n- Implementierung von Unit- und Integrationstests mit Jest und der React Testing Library zur Gewährleistung von Anwendungsqualität und -stabilität.'
    }
  ],
  education: [
    { id: 'edu1', degree: 'Wirtschaftsinformatik', institution: 'Fiktive Deutsche Universität', startDate: '2014-01', endDate: '2016-12' }
  ],
  skills: 'React, TypeScript, JavaScript (ES6+), Next.js, HTML5, CSS3, SASS, Styled-Components, Redux, Zustand, Jest, React Testing Library, Storybook, Figma, Git, CI/CD, Web-Barrierefreiheit',
  languages: [
    { id: 'lang1', language: 'Deutsch', proficiency: 'Muttersprache' },
    { id: 'lang2', language: 'Englisch', proficiency: 'Fließend' }
  ]
};

const jaSampleData: ResumeData = {
  personalInfo: {
    name: '田中 健太',
    title: 'シニアフロントエンド開発者',
    phone: '+81 3-1234-5678',
    email: 'kenta.tanaka@email.jp',
    linkedin: 'https://linkedin.com/in/kentatanaka-dev',
    portfolio: 'https://github.com/kentatanaka-dev',
    address: '東京都渋谷区渋谷2-24-12',
    driversLicense: '普通自動車第一種運転免許',
    photo: null,
  },
  summary: '8年以上の経験を持つシニアフロントエンド開発者で、レスポンシブで高性能なユーザーインターフェースの作成を専門としています。React、TypeScript、および最新のJavaScriptエコシステムに精通しています。デザインシステム、アクセシビリティ、そして複雑なアイデアを直感的でエレガントなデジタル体験に変えることに情熱を注いでいます。',
  experience: [
    {
      id: 'exp1',
      jobTitle: 'シニアフロントエンド開発者',
      company: '株式会社イノベートテック',
      startDate: '2020-01',
      endDate: '現在',
      description: '- 新しいEコマースプラットフォームの開発を主導し、売上転換率を20%向上させました。\n- Storybookを使用して完全なデザインシステムを構築・維持し、UIの一貫性とチームの生産性を30%向上させました。\n- コアウェブバイタル（LCP、FID、CLS）を最適化し、ページの読み込み時間を40%削減しました。\n- ジュニア開発者の指導・育成を行い、ベストコーディングプラクティスと建設的なレビューを推進しました。'
    },
    {
      id: 'exp2',
      jobTitle: 'フロントエンド開発者',
      company: 'デジタルワークスエージェンシー',
      startDate: '2017-06',
      endDate: '2019-12',
      description: '- ReactとReduxを使用して、さまざまなセクターのクライアント向けにリッチでインタラクティブなインターフェースを開発しました。\n- UX/UIチームと協力し、ワイヤーフレームやプロトタイプを忠実度の高いコードに変換しました。\n- JestとReact Testing Libraryを使用して単体テストと統合テストを実装し、アプリケーションの品質と安定性を確保しました。'
    }
  ],
  education: [
    { id: 'edu1', degree: '情報システム学', institution: '架空の日本の大学', startDate: '2014-01', endDate: '2016-12' }
  ],
  skills: 'React, TypeScript, JavaScript (ES6+), Next.js, HTML5, CSS3, SASS, Styled-Components, Redux, Zustand, Jest, React Testing Library, Storybook, Figma, Git, CI/CD, ウェブアクセシビリティ',
  languages: [
    { id: 'lang1', language: '日本語', proficiency: 'ネイティブ' },
    { id: 'lang2', language: '英語', proficiency: 'ビジネスレベル' }
  ]
};

export const sampleData = {
    'pt-BR': ptSampleData,
    'en-US': enSampleData,
    'es-ES': esSampleData,
    'fr-FR': frSampleData,
    'de-DE': deSampleData,
    'ja-JP': jaSampleData,
}