// No proficiency percentages on purpose — just what is used in real projects.
export const skillCategories = [
  {
    id: 'mobile',
    title: 'Mobile Development',
    icon: 'Smartphone',
    blurb: 'Cross-platform apps for Android and iOS from a single Flutter codebase.',
    skills: ['Flutter', 'Dart', 'Android', 'iOS', 'BLoC', 'Cubit'],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    blurb: 'Full-stack delivery with APIs and relational data behind the apps.',
    skills: ['Node.js', 'Express.js', 'PostgreSQL', 'REST APIs'],
  },
  {
    id: 'tools',
    title: 'Tools & Services',
    icon: 'Wrench',
    blurb: 'The everyday toolkit for building, testing and shipping.',
    skills: [
      'Firebase',
      'Git',
      'Bitbucket',
      'Postman',
      'Figma',
      'Xcode',
      'Android Studio',
      'VS Code',
      'DBeaver',
      'SourceTree',
    ],
  },
  {
    id: 'additional',
    title: 'Additional Strengths',
    icon: 'Sparkles',
    blurb: 'Everything it takes to get an app to production and keep it there.',
    skills: [
      'API Integration',
      'Payment Gateway Integration',
      'Firebase Auth, Push, Analytics & Crashlytics',
      'Application Debugging',
      'App Deployment',
      'Production Support',
    ],
  },
];

// Short list used for the floating badges in the hero.
export const heroBadges = ['Flutter', 'Dart', 'Firebase', 'Node.js', 'PostgreSQL', 'BLoC'];
