window.I18N = window.I18N || {};
window.I18N.en = {
  meta: {
    title: 'Bolatkhan Lesbay — KBTU student, C++ and competitive programming',
    description: 'Personal website of Bolatkhan Lesbay: studies at KBTU, completed subjects, projects, achievements and future plans.'
  },
  ui: {
    skip: 'Skip to main content',
    navLabel: 'Main menu',
    langLabel: 'Choose language',
    menu: 'Menu',
    toTop: 'Back to top'
  },
  nav: {
    education: 'Education',
    subjects: 'Subjects',
    activities: 'Interests',
    projects: 'Projects',
    plans: 'Plans',
    contact: 'Contact',
    privacy: 'Privacy'
  },
  intro: {
    greeting: 'Hi, I am',
    name: 'Bolatkhan Lesbay',
    tagline: 'Third-year Computer Science and Software Engineering student at KBTU.',
    text: 'I am into algorithms, C++ and competitive programming. I enjoy taking a hard problem apart and turning the solution into fast, clean code. This site is about my studies, projects and goals.',
    ctaProjects: 'See my projects',
    ctaContact: 'Get in touch',
    avatarAlt: 'Initials “LB” on a blue-violet background'
  },
  education: {
    title: 'Education',
    items: [
      {
        period: '2024 — present',
        place: 'Kazakh-British Technical University (KBTU)',
        degree: 'BSc, Computer Science and Software Engineering, 3rd year',
        text: 'Building a foundation in programming, algorithms, databases, operating systems and web development.'
      },
      {
        period: 'Graduated in 2024',
        place: 'IQanat High School of Burabay',
        degree: 'High school',
        text: 'At school I got into mathematics and olympiads and won prizes at national competitions.'
      }
    ]
  },
  subjects: {
    title: 'Completed subjects',
    intro: 'The KBTU courses that gave me the most:',
    items: [
      {
        name: 'Principles of Programming',
        text: 'This is where I learned C++. It was this course that got me interested in competitive programming.'
      },
      {
        name: 'Databases',
        text: 'Learned how database servers are organised and work, how to design tables and how to write queries in SQL.'
      },
      {
        name: 'Algorithms and Data Structures (ADS)',
        text: 'Studied a range of algorithms. The biggest takeaways: shortest-path algorithms for finding a route on a map, and the different kinds of sorting.'
      },
      {
        name: 'Operating Systems',
        text: 'Understood how a computer works inside: how a program runs at the level of the processor, memory and files.'
      },
      {
        name: 'Web Development',
        text: 'Learned how websites work: HTML, CSS, JavaScript and how the browser talks to the server.'
      }
    ]
  },
  activities: {
    title: 'Hobbies, achievements and activities',
    hobbiesTitle: 'Hobbies',
    achievementsTitle: 'Achievements',
    extraTitle: 'Extracurricular activities',
    hobbies: ['Counter-Strike 2', 'Sudoku', 'Logic puzzles', 'Competitive programming'],
    achievements: [
      'Several prize places at national mathematics olympiads in Kazakhstan',
      'STEM GO international olympiad — silver medal',
      'Sport: “Best Goalkeeper” cup — twice'
    ],
    extra: [
      'I am not a member of university clubs at the moment. I spend my free time solving competitive programming problems.'
    ]
  },
  projects: {
    title: 'Projects',
    items: [
      {
        name: 'EcoCircle KBTU',
        stack: 'HTML · CSS · JavaScript',
        text: 'A Kazakh-language landing page that encourages waste sorting on the KBTU campus: Green Coins rewards, prizes, a leaderboard and an FAQ, over an animated canvas background.',
        url: 'https://github.com/for-projects/My_projects/tree/main/eco_circle',
        urlLabel: 'View on GitHub'
      },
      {
        name: 'Pomodoro timer',
        stack: 'HTML · CSS · JavaScript',
        text: 'A focus timer with pomodoro, short-break and long-break modes. Durations are saved in localStorage and a sound plays when a stage ends.',
        url: 'https://github.com/for-projects/My_projects/tree/main/Pomodora',
        urlLabel: 'View on GitHub'
      },
      {
        name: 'Animated clock',
        stack: 'Pug · Stylus · JavaScript',
        text: 'A digital clock whose digits scroll on strips — my first web project, where I learned to work with the DOM and CSS animations.',
        url: 'https://github.com/for-projects/My_projects/tree/main/First_project(clock)',
        urlLabel: 'View on GitHub'
      }
    ]
  },
  plans: {
    title: 'Future plans',
    items: [
      'Become an ICPC champion.',
      'Become one of the strongest C++ specialists.',
      'Start my own business.'
    ]
  },
  contact: {
    title: 'Contact',
    intro: 'Feel free to write about projects, competitive programming or working together.',
    email: '',
    links: [
      { label: 'GitHub: for-projects', url: 'https://github.com/for-projects' }
    ]
  },
  form: {
    name: 'Your name',
    email: 'Email',
    message: 'Message',
    submit: 'Prepare email',
    note: 'The form stores nothing: the button opens a ready email in your own mail app.',
    subject: 'Message from the website',
    sent: 'Your mail app has been opened. Send the email from there.',
    errors: {
      name: 'Please enter your name (at least 2 characters).',
      email: 'Please enter a valid email, for example name@example.com.',
      message: 'The message must be at least 10 characters long.',
      summary: 'The form cannot be sent: please correct the marked fields.',
      unavailable: 'A contact address has not been added yet.'
    }
  },
  privacy: {
    title: 'Privacy',
    text: 'This site contains only what I agreed to publish: my name, studies, interests and public links. Phone number, address, grades and documents are deliberately not published. The site uses no cookies or analytics; the browser stores only the chosen language. The contact form does not send data to any server.'
  }
};
