// Revised wording for the service pages (same facts and offers as ../shared/services.js).
export const TRAINING = {
  title: 'Training courses',
  items: [
    [
      'Courses',
      'A full educational video library with more than 200 recorded lessons, organized by category and covering different levels of experience.',
    ],
    [
      'Assignments',
      'Short quizzes throughout the lessons help you grow, engage with the material and receive live feedback.',
    ],
    [
      'Evaluations',
      'Each course ends with a full interactive test that measures what you have learned and the progress you have made along the way.',
    ],
  ],
  next: { to: '/services/coaching-npxcw', label: '24/7 customer care' },
};

export const COACHING = {
  title: '24/7 customer care',
  items: [
    [
      'Weekly sessions',
      'As a partner, you have access to 1-on-1 coaching every week. Each session is designed to answer your questions and shape a path around your work ethic, your business goals and more.',
    ],
    [
      'Always there for you',
      'Depending on your business needs, we’ll provide a dedicated account specialist to help you tackle any challenge you face and share advice on staying engaged in your growth.',
    ],
    [
      'Mapping your future',
      'We help you look beyond today’s obstacles and plan the future of your business. Building on our 1-on-1 sessions, we’ll map a path that sets you up for success.',
    ],
  ],
  next: { to: '/services/training-xalc2', label: 'Training courses', back: true },
};
