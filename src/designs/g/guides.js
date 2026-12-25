// The five education topics already named on the site, each with a short practical guide.
// The guides give general advice. Rows and pages marked as examples are examples, not client data.
export const GUIDES = [
  {
    slug: 'key-performance-indicators',
    picture: 'target',
    name: 'Managing key performance indicators',
    short: 'Know which numbers matter to your business, and keep them up to date.',
    summary:
      'A key performance indicator, or KPI, is a number that tells you whether something important is going to plan. A few well-chosen ones show you where to act. Too many leave you with a page of figures and no clear next step.',
    why: [
      'Every business produces numbers: sales, hours, stock, messages answered. Most of them are interesting. Only a few tell you whether you are getting closer to your goal.',
      'When those few are agreed and visible, a meeting can go straight to what should be done about a result, because nobody has to ask which figure is right. Problems also show up earlier, while they are still small enough to fix calmly.',
    ],
    good: [
      ['It answers a question you care about', 'If nobody would act differently when the number changes, it does not belong on the list.'],
      ['Everyone reads it the same way', 'One sentence says what is counted, what is left out and where the figure comes from.'],
      ['One person looks after it', 'They keep it up to date, and speak up when it moves.'],
      ['It arrives in time to act', 'A weekly figure that is roughly right can help more than a perfect one that comes a month late.'],
      ['It has something to compare with', 'Last month, the same month last year, or a target. A number alone says very little.'],
    ],
    start: [
      'Write down one goal for the next twelve months, in a single sentence.',
      'List the two or three questions you would ask to find out whether you are on the way.',
      'Choose one number to answer each question. Use figures you already have wherever you can.',
      'Agree on who updates each number, and on which day.',
      'Look at the numbers together on a fixed day. After three months, drop any that never led to a decision.',
    ],
    mistakes: [
      ['Measuring what is easy', 'The simplest figure to collect is not always the one that matters.'],
      ['Following too many at once', 'Five numbers that people know by heart do more than fifty in a file.'],
      ['Changing the way of counting', 'If you have to change it, note the date. Otherwise the trend tells the wrong story.'],
      ['Using numbers to blame', 'People stop reporting problems when a bad figure only brings trouble.'],
    ],
    ask: [
      'Which three numbers would you want to see first after a month away?',
      'Would two people on your team explain each number in the same way?',
      'When did a number last change a decision?',
    ],
    help: 'Your education plan can start with the indicators that follow from your goals. Bring the figures you already have to a 1-on-1 session, and we will look at them together.',
  },
  {
    slug: 'workflow-methods',
    picture: 'flow',
    name: 'Designing and monitoring workflow methods',
    short: 'Set out how work gets done, then check that it holds up from day to day.',
    summary:
      'A workflow is the path a piece of work takes from the first request to the finished result. Writing it down helps people work in the same way. Checking it regularly keeps it useful.',
    why: [
      'In many businesses, the way of working lives in one or two people’s heads. That is fine until someone is away, the work doubles, or a customer gets two different answers.',
      'A shared workflow takes the pressure off memory. New people learn it faster and handovers go more smoothly. When something goes wrong, you can look at the step where it happened before you look at the person who was there.',
    ],
    good: [
      ['It has a clear start and end', 'Everyone knows what sets the work in motion, and what counts as finished.'],
      ['Every step has an owner', 'A name or a role, so that nothing waits for someone who does not know it is waiting.'],
      ['Handovers are described', 'Delays often hide between steps. Say what is passed on, to whom and in what form.'],
      ['Checks come early', 'A mistake found at the second step is easier to put right than one found by the customer.'],
      ['It fits on a page', 'If it needs ten pages, it is probably several workflows.'],
    ],
    start: [
      'Choose one task that happens every week and causes regular questions.',
      'Follow it once from start to finish. Note what really happens, workarounds included.',
      'Write the steps in order, with an owner for each one.',
      'Remove a step that nobody needs, and add a check where mistakes usually begin.',
      'Try it for a month, then ask the people who use it what they would change.',
    ],
    mistakes: [
      ['Describing the ideal', 'A workflow that ignores how work is really done will be ignored in return.'],
      ['Writing it alone', 'The people who do the job know where it gets stuck.'],
      ['Never looking again', 'Products, tools and people change. Put a review date in the calendar.'],
      ['Checking everything', 'Too many approvals slow good work down. Keep them for the steps where a mistake would hurt.'],
    ],
    ask: [
      'Which task would stop if one person were away for two weeks?',
      'Where does work wait the longest, and who knows that it is waiting?',
      'How would you notice that a step had stopped working?',
    ],
    help: 'We help you learn how to set out your main workflows and choose what to watch in each one. In a 1-on-1 session, we can follow a real task from your business, from the first request to the finished result.',
  },
  {
    slug: 'automated-reporting',
    picture: 'report',
    name: 'Maintaining automated reporting',
    short: 'Let routine reports run on their own, and keep your attention for the decisions.',
    summary:
      'An automated report collects its own figures and arrives on time, without anyone building it by hand. Setting one up is half the job. Keeping it correct, useful and trusted is the other half.',
    why: [
      'Reports made by hand take time, and they often take it from the people who should be reading them. They also change a little with every round: a different date, a missing row, a formula copied one line short.',
      'Automation takes care of the routine, so the discussion can start with what the figures mean. That works for as long as people trust the report, and trust is what maintenance protects.',
    ],
    good: [
      ['It has one purpose', 'A reader can say in a sentence which decision it supports.'],
      ['It names its sources', 'Each figure can be traced back to where it came from.'],
      ['It shows its age', 'The date of the last update is on the first page.'],
      ['It says when something is wrong', 'If a source is missing, the report tells you. It never shows an old figure as a new one.'],
      ['Someone looks after it', 'One person checks it, fixes it and decides when it is no longer needed.'],
    ],
    start: [
      'List every report you make by hand, how often you make it and who reads it.',
      'Stop the ones that nobody would miss.',
      'Pick one that is made often, and always in the same way.',
      'Run the automated version beside the manual one until the two agree for a few rounds.',
      'Give it an owner, and a date to check that it is still needed.',
    ],
    mistakes: [
      ['Automating a mess', 'If the manual report is confusing, an automated version only delivers the confusion faster.'],
      ['Setting it and forgetting it', 'Sources change quietly. A short, regular check keeps surprises away.'],
      ['Sending it to everyone', 'A report that goes to too many people is soon read by none of them.'],
      ['Leading with the detail', 'Put the answer at the top and the detail behind it.'],
    ],
    ask: [
      'Which report would you notice if it stopped arriving?',
      'How much time does your team spend each month putting figures together?',
      'If a figure were wrong, who would find the mistake?',
    ],
    help: 'We help you learn which reports are worth automating, what to check and how to keep them useful as your business changes. The indicators you follow already are a natural place to begin.',
  },
  {
    slug: 'online-academy',
    picture: 'academy',
    name: 'Building an online academy',
    short: 'Give your people and your customers one place to learn.',
    summary:
      'An online academy is one place where your people, your customers or both can learn what they need, when it suits them. It gathers what your business already knows and puts it in an order that makes sense to someone new.',
    why: [
      'Most businesses give the same explanations again and again: to each new colleague, to each new customer, and every time a product changes. An academy lets you explain a thing once, and explain it well.',
      'People can learn at their own speed and return to a lesson when they need it. Your experts get time back for the questions that really need them.',
    ],
    good: [
      ['It is built around the learner', 'Topics follow what people need to do, whatever your departments are called.'],
      ['Lessons are short', 'One lesson answers one question.'],
      ['It has a clear order', 'A beginner knows where to start, and an experienced person can skip ahead.'],
      ['It checks understanding', 'Short quizzes help people notice what they missed while the lesson is still fresh.'],
      ['It stays current', 'Each lesson has someone who keeps it up to date.'],
    ],
    start: [
      'Choose one group of learners, such as new colleagues or new customers.',
      'Collect the ten questions they ask most often.',
      'Record or write a short lesson for each one, with the person who answers it best.',
      'Put the lessons in order, and add a few questions after each.',
      'Let a small group try it. Watch where they stop, and improve those lessons first.',
    ],
    mistakes: [
      ['Recording everything', 'Two hours of video is hard to finish, and harder to keep up to date.'],
      ['Starting with the platform', 'Decide what people need to learn before you choose the tool.'],
      ['Leaving no time to learn', 'Courses get finished when time is set aside for them.'],
      ['Forgetting the end', 'A final test and a word of recognition give people a reason to complete the course.'],
    ],
    ask: [
      'What do you find yourself explaining most often?',
      'What should a new person be able to do after one week, and after one month?',
      'What could your customers do on their own if someone showed them how?',
    ],
    help: 'Our own training courses are built this way, with lessons in categories, short quizzes and a full test for each course. We help you use the same idea for what your business knows.',
  },
  {
    slug: 'support-manuals',
    picture: 'manual',
    name: 'Producing support manuals',
    short: 'Put know-how in writing, so the right answer is easy to find.',
    summary:
      'A support manual puts know-how in writing, so that people can find the right answer when they need it. The best ones are short, easy to search and written for someone in the middle of a task.',
    why: [
      'Knowledge that is not written down leaves when people do. It also costs a little time every day, as colleagues stop one another to ask what was already answered last week.',
      'A good manual gives everyone the same reliable answer at any hour. It also gives new people the confidence to begin on their own.',
    ],
    good: [
      ['It starts from the task', 'People find “How to change a delivery address” sooner than “Deliveries, chapter 4”.'],
      ['One page covers one task', 'Readers can follow it while they work.'],
      ['The steps are in order', 'Each one begins with what to do: open, enter, check, send.'],
      ['It says what can go wrong', 'One line about the usual problem can save a call.'],
      ['It shows a name and a date', 'Readers can see who looks after the page, and when it was last reviewed.'],
    ],
    start: [
      'For two weeks, note each question that comes up more than once.',
      'Write a page for the most common one. Keep it to a single task.',
      'Ask someone who has never done the task to follow it, and watch without helping.',
      'Fix whatever made them stop.',
      'Keep all the pages in one place, and make it the first place everyone looks.',
    ],
    mistakes: [
      ['Writing for experts', 'If the page itself needs explaining, it is not finished.'],
      ['Making one long document', 'People come for an answer. Few of them start at the first page.'],
      ['Leaving it without an owner', 'When nobody is in charge, pages slowly stop being true.'],
      ['Hiding it', 'The best manual is no use in a folder that nobody remembers.'],
    ],
    ask: [
      'Which question did you answer twice this week?',
      'If your most experienced person were away tomorrow, what would nobody else know?',
      'Can a new person find an answer without asking where to look?',
    ],
    help: 'We help you learn what to write down, how to structure it and how to keep it current, for your team and for your customers.',
  },
];

export const pathOf = (guide) => `/education/${guide.slug}`;

// One statement per topic, in the same order as the guides
export const STATEMENTS = [
  'We review a small set of key numbers regularly, and everyone knows what they mean.',
  'Our main tasks follow an agreed way of working that we check and improve.',
  'Our regular reports arrive on time without someone building them by hand.',
  'New people and customers have one place where they can learn what they need.',
  'When a question comes up twice, the answer is written down and easy to find.',
];

export const KPI_ROWS = [
  ['Keep customers for longer', 'Are customers coming back?', 'Share of customers who buy again', 'Sales', 'Monthly'],
  ['Get paid on time', 'How long do we wait for payment?', 'Average days from invoice to payment', 'Finance', 'Weekly'],
  ['Answer people faster', 'How long do customers wait for us?', 'Average time to the first reply', 'Support', 'Weekly'],
  ['Train new people well', 'How soon can they work on their own?', 'Days until the first independent task', 'Team lead', 'For each new person'],
];

export const FLOW_STEPS = [
  ['Request', 'The customer asks for something.', 'How many requests arrive'],
  ['Check', 'We make sure we have everything we need.', 'How many come in incomplete'],
  ['Work', 'The task gets done.', 'How long it takes'],
  ['Review', 'A second person looks at the result.', 'How many go back a step'],
  ['Deliver', 'The customer receives it.', 'Whether it came when promised'],
];

export const REPORT_CHAIN = [
  ['Sources', 'Sales, accounts, support, stock.', 'Has a system, a column or a person changed?'],
  ['Collect', 'The figures are gathered on a fixed schedule.', 'Did everything arrive, and on time?'],
  ['Check', 'Totals are compared with a figure you trust.', 'Is anything missing, doubled or far from normal?'],
  ['Report', 'The same page, in the same order, every time.', 'Can someone read it in two minutes?'],
  ['Decide', 'People agree on what to do next.', 'Did the report lead to a decision?'],
];

export const AUTOMATE = [
  ['Automate it now', 'It is made every week or month, from the same sources and in the same layout.'],
  ['Tidy it up first', 'It is made often, but the figures or the layout keep changing.'],
  ['Keep it by hand', 'It is made once, or it needs judgment and explanation each time.'],
];

// Each column lists what is on that level. The number is the entry the example follows.
export const ACADEMY = [
  ['Category', ['Getting started', 'Our products', 'Serving customers', 'Working safely'], 0],
  ['Course', ['Who does what', 'Your first week', 'Our tools'], 1],
  ['Lesson', ['How a day runs', 'Where to ask for help', 'Your first request'], 2],
  ['Check', ['Short quiz after the lesson', 'Full test after the course'], 1],
];

export const MANUAL = {
  title: 'How to change a delivery address',
  when: 'A customer asks for a different address after placing an order.',
  steps: [
    'Open the order and check that it has not been sent.',
    'Enter the new address and read it back to the customer.',
    'Save the change and send a new confirmation.',
    'Add a note to the order with today’s date and your name.',
  ],
  wrong: 'The order has already left. Ask the delivery team before you promise a new date.',
  owner: 'Looked after by the delivery team. Last reviewed on: add the date.',
  notes: [
    ['The task, in plain words', 'Use the words a reader would search for.'],
    ['When to use the page', 'Readers know at once whether they are in the right place.'],
    ['The steps', 'Each one starts with a verb and fits on a line or two.'],
    ['The usual problem', 'What most often goes wrong, and what to do about it.'],
    ['A name and a date', 'People trust a page when they can see that someone looks after it.'],
  ],
};
