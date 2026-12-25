import { PHOTOS } from './photos';

// Text of the two service pages, word for word from TrainingPage and CoachingPage.
export const TRAINING = {
  title: 'Training courses',
  photo: PHOTOS.training,
  position: '62% 40%',
  items: [
    [
      'Courses',
      'A full-size educational video library, divided into categories, with more than 200 recorded lessons from different experience levels.',
    ],
    [
      'Assignments',
      'Throughout the lessons, short quizzes are introduced. This will also allow you to grow and interact with the knowledge base and receive live feedback.',
    ],
    [
      'Evaluations',
      'After a course is completed, a full interactive test is presented to test the knowledge gained and progress throughout the educational journey.',
    ],
  ],
  next: { to: '/services/coaching-npxcw', label: '24/7 Customer care' },
};

export const COACHING = {
  title: '24/7 customer care',
  photo: PHOTOS.coaching,
  position: '50% 35%',
  items: [
    [
      'Weekly sessions',
      'When you become a partner, you get access to 1-on-1 coaching sessions every week. These sessions are designed to answer your questions and help you carve a path curated to your work ethics, business goals, and more.',
    ],
    [
      'Always there for you',
      'Depending on your business needs, we’ll provide you with a dedicated account specialist who will help you address any challenges or situations you’re facing as well as tips for how to stay engaged in your growth.',
    ],
    [
      'Future-mindset mapping',
      'Besides overcoming your current obstacles, we also want to help you plan the future of your business. Based on our 1-on-1 sessions, we will map setting you up for success.',
    ],
  ],
  next: { to: '/services/training-xalc2', label: 'Training courses', back: true },
};
