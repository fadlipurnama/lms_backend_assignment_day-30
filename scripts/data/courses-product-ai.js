export const productAiCourses = [
  {
    title: 'Digital Product Management & Agile Delivery',
    description: 'Learn problem discovery, user interviews, PRD writing, roadmap prioritization, and sprint collaboration with engineering teams.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809422/product-management-agile.png',
    slug: 'product-management-agile-discovery',
    price: 59.00, rating: 4.8, reviewCount: 141, featured: true,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '2h 00m', sections: [
      { id: 's1', title: 'Product Discovery, User Needs & Prioritization', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l1', title: 'Validating User Problems & Opportunity Solution Trees', duration: '19:10', isPreview: true },
        { id: 'l2', title: 'Building User Personas, Journeys & Success Metrics', duration: '21:20', isPreview: true },
        { id: 'l3', title: 'Feature Prioritization (RICE / MoSCoW) & Product Roadmaps', duration: '19:30', isPreview: false },
      ]},
      { id: 's2', title: 'PRDs, Acceptance Criteria & Agile Execution', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Writing Clear PRDs & Measurable Acceptance Criteria', duration: '22:00', isPreview: false },
        { id: 'l5', title: 'Daily Collaboration with UI/UX & Engineers', duration: '18:40', isPreview: false },
        { id: 'l6', title: 'Sprint Planning, Reviews & Release Evaluation', duration: '19:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Sarah Johnson', role: 'Junior PM', rating: 5, date: '2 weeks ago', comment: 'The opportunity solution tree framework changed how I approach every product decision.' },
      { id: 'r2', user: 'Marcus Chen', role: 'Product Manager', rating: 5, date: '1 month ago', comment: 'PRD writing section is the most practical I have found. Used the template on day one.' },
      { id: 'r3', user: 'Anika Patel', role: 'Associate PM', rating: 4, date: '3 weeks ago', comment: 'Sprint collaboration with engineers section gave me real scripts for difficult conversations.' },
    ],
  },
  {
    title: 'AI-Assisted Development & Practical Prompting',
    description: 'Accelerate coding, debugging, refactoring, and UI prototyping with structured prompts while keeping full code ownership and review.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809396/ai-assisted-development.png',
    slug: 'prompt-engineering-ai-assisted-dev',
    price: 45.00, rating: 4.9, reviewCount: 205, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 40m', sections: [
      { id: 's1', title: 'Clear Context, Task Specs & Prompt Iteration', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l1', title: 'Framing Stack Context, Goals & Clear Constraints', duration: '16:20', isPreview: true },
        { id: 'l2', title: 'Breaking Large Features into Measurable Steps', duration: '17:30', isPreview: true },
        { id: 'l3', title: 'Correcting Off-Target or Over-Engineered AI Output', duration: '16:10', isPreview: false },
      ]},
      { id: 's2', title: 'Debugging, Refactoring & Code Quality Verification', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l4', title: 'Systematically Debugging Error Logs & Edge Cases', duration: '17:15', isPreview: false },
        { id: 'l5', title: 'Refactoring Components & Organizing Folder Structure', duration: '16:45', isPreview: false },
        { id: 'l6', title: 'Self Code Review & Maintaining Code Security', duration: '16:00', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Tomás Reyes', role: 'Full-Stack Developer', rating: 5, date: '2 weeks ago', comment: 'The prompt iteration framework reduced my AI tool usage time by half while improving output quality.' },
      { id: 'r2', user: 'Aditi Verma', role: 'Frontend Engineer', rating: 5, date: '1 month ago', comment: 'Correcting off-target AI output section is something no other AI course covers. Incredibly useful.' },
      { id: 'r3', user: 'James Obi', role: 'Software Engineer', rating: 5, date: '3 weeks ago', comment: 'Practical from start to finish. These techniques immediately changed how I work with AI tools daily.' },
    ],
  },
  {
    title: 'Design Thinking & Problem Discovery',
    description: 'Apply the design thinking process to identify real user problems, generate creative solutions, and test assumptions before writing a single line of code.',
    image: '/assets/images/courses/design-thinking-problem-discovery.png',
    slug: 'design-thinking-problem-discovery',
    price: 49.00, rating: 4.7, reviewCount: 128, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '2h 00m', sections: [
      { id: 's1', title: 'Empathize, Define & Ideate', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l1', title: 'The Design Thinking Process: Five Stages Overview', duration: '11:00', isPreview: true },
        { id: 'l2', title: 'Empathy Interviews and Observation Techniques', duration: '22:30', isPreview: true },
        { id: 'l3', title: 'Problem Definition: HMW Statements and POV', duration: '26:30', isPreview: false },
      ]},
      { id: 's2', title: 'Ideate, Prototype & Test', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Ideation Methods: Brainstorming, Crazy 8s, SCAMPER', duration: '20:00', isPreview: false },
        { id: 'l5', title: 'Rapid Prototyping: Paper, Digital, and Wizard-of-Oz', duration: '19:30', isPreview: false },
        { id: 'l6', title: 'Testing Assumptions with Real Users in One Day', duration: '20:30', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Leila Nasser', role: 'Innovation Manager', rating: 5, date: '2 weeks ago', comment: 'The HMW statement framework alone is worth the course. Applied it in my next workshop immediately.' },
      { id: 'r2', user: 'David Park', role: 'Product Designer', rating: 5, date: '1 month ago', comment: 'Empathy interview techniques are explained with real examples. Very different from the textbook version.' },
      { id: 'r3', user: 'Chioma Nwosu', role: 'Startup Founder', rating: 4, date: '3 weeks ago', comment: 'Helped us pivot our idea before spending six months building the wrong thing.' },
    ],
  },
  {
    title: 'OKR Frameworks & Goal Setting for Teams',
    description: 'Write meaningful OKRs that connect team work to company strategy, run quarterly check-ins, and avoid the most common OKR implementation mistakes.',
    image: '/assets/images/courses/okr-frameworks-goal-setting.png',
    slug: 'okr-frameworks-goal-setting-teams',
    price: 45.00, rating: 4.6, reviewCount: 94, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 50m', sections: [
      { id: 's1', title: 'OKR Fundamentals', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'What Are OKRs and Why Most Companies Do Them Wrong', duration: '14:00', isPreview: true },
        { id: 'l2', title: 'Writing Ambitious Objectives and Measurable Key Results', duration: '19:30', isPreview: true },
        { id: 'l3', title: 'Connecting Team OKRs to Company Strategy', duration: '21:30', isPreview: false },
      ]},
      { id: 's2', title: 'OKR Cadence & Anti-Patterns', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Quarterly Planning, Weekly Check-ins, and Scoring', duration: '18:40', isPreview: false },
        { id: 'l5', title: 'OKR Anti-Patterns: Sandbagging, Output Metrics, and Task Lists', duration: '17:20', isPreview: false },
        { id: 'l6', title: 'Retrospectives and Improving OKR Quality Over Quarters', duration: '15:00', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Elena Papadopoulos', role: 'Head of Product', rating: 5, date: '2 weeks ago', comment: 'The anti-patterns section alone fixed three issues we had been struggling with for two quarters.' },
      { id: 'r2', user: 'Kweku Mensah', role: 'Engineering Manager', rating: 4, date: '1 month ago', comment: 'Very clear on the difference between output metrics and outcome metrics. That distinction is everything.' },
      { id: 'r3', user: 'Sakura Ito', role: 'Product Lead', rating: 5, date: '3 weeks ago', comment: 'Practical and direct. I could run our next OKR planning session immediately after finishing this.' },
    ],
  },
  {
    title: 'User Story Mapping & Backlog Refinement',
    description: 'Build user story maps that keep the whole team aligned on user journeys, then refine backlogs with well-sized stories, acceptance criteria, and dependencies.',
    image: '/assets/images/courses/user-story-mapping-backlog.png',
    slug: 'user-story-mapping-backlog-refinement',
    price: 39.00, rating: 4.6, reviewCount: 86, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 45m', sections: [
      { id: 's1', title: 'User Story Mapping', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l1', title: 'The Story Map Structure: Activities, Tasks, and User Stories', duration: '15:20', isPreview: true },
        { id: 'l2', title: 'Running a Story Mapping Workshop with Your Team', duration: '17:40', isPreview: true },
        { id: 'l3', title: 'Slicing Releases: MVP, v1, and v2', duration: '17:00', isPreview: false },
      ]},
      { id: 's2', title: 'Backlog Refinement & Story Quality', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Writing INVEST Stories and Splitting Epics', duration: '19:30', isPreview: false },
        { id: 'l5', title: 'Acceptance Criteria: Given-When-Then and BDD', duration: '18:10', isPreview: false },
        { id: 'l6', title: 'Estimation Techniques: Planning Poker and T-Shirt Sizes', duration: '17:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Ben Okafor', role: 'Scrum Master', rating: 5, date: '2 weeks ago', comment: 'The workshop facilitation tips in the story mapping section are immediately practical.' },
      { id: 'r2', user: 'Mei Lin Chang', role: 'Product Manager', rating: 4, date: '1 month ago', comment: 'BDD acceptance criteria section helped our QA team enormously. Clear, applicable examples.' },
      { id: 'r3', user: 'Aleksander Nowak', role: 'Agile Coach', rating: 5, date: '3 weeks ago', comment: 'The release slicing framework is the clearest explanation of MVP I have seen in any course.' },
    ],
  },
  {
    title: 'Stakeholder Communication & Executive Alignment',
    description: 'Communicate product strategy, tradeoffs, and status to executives and cross-functional stakeholders in a way that builds trust and drives decisions.',
    image: '/assets/images/courses/stakeholder-communication-alignment.png',
    slug: 'stakeholder-communication-executive-alignment',
    price: 55.00, rating: 4.7, reviewCount: 103, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 55m', sections: [
      { id: 's1', title: 'Stakeholder Mapping & Communication Strategy', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Stakeholder Mapping: Influence, Interest, and Needs', duration: '16:20', isPreview: true },
        { id: 'l2', title: 'Adapting Communication Style for Different Audiences', duration: '18:40', isPreview: true },
        { id: 'l3', title: 'Managing Competing Priorities Without Burning Bridges', duration: '19:00', isPreview: false },
      ]},
      { id: 's2', title: 'Executive Presentations & Difficult Conversations', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'The One-Page Executive Update: Structure and Templates', duration: '20:30', isPreview: false },
        { id: 'l5', title: 'Presenting Tradeoffs and Saying No with Confidence', duration: '21:10', isPreview: false },
        { id: 'l6', title: 'Handling Pushback and Turning Critics into Advocates', duration: '18:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Oluwafemi Adeyemi', role: 'Senior PM', rating: 5, date: '2 weeks ago', comment: 'The one-page executive update template is something I use every single week now.' },
      { id: 'r2', user: 'Hanna Larsson', role: 'Product Lead', rating: 5, date: '1 month ago', comment: 'Saying no with confidence section gave me language I had been searching for for years.' },
      { id: 'r3', user: 'Ravi Krishnamurti', role: 'Director of Product', rating: 4, date: '3 weeks ago', comment: 'Practical and direct. The stakeholder mapping framework applies equally to internal and external stakeholders.' },
    ],
  },
  {
    title: 'Product Analytics & Funnel Metrics',
    description: 'Set up product analytics, define meaningful funnels, interpret drop-off data, and use metrics to prioritize where to invest engineering effort.',
    image: '/assets/images/courses/product-analytics-funnel-metrics.png',
    slug: 'product-analytics-funnel-metrics',
    price: 55.00, rating: 4.8, reviewCount: 119, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 05m', sections: [
      { id: 's1', title: 'Analytics Setup & Event Taxonomy', lessonCount: 4, duration: '1h 10m', lessons: [
        { id: 'l1', title: 'Choosing Between Mixpanel, Amplitude, and PostHog', duration: '14:00', isPreview: true },
        { id: 'l2', title: 'Designing a Clean Event Taxonomy', duration: '18:30', isPreview: true },
        { id: 'l3', title: 'Implementing Event Tracking in React Applications', duration: '21:40', isPreview: false },
        { id: 'l4', title: 'Identity Resolution: Anonymous to Identified Users', duration: '15:50', isPreview: false },
      ]},
      { id: 's2', title: 'Funnel Analysis & Decision-Making', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l5', title: 'Building Conversion Funnels and Spotting Drop-Off Points', duration: '19:20', isPreview: false },
        { id: 'l6', title: 'Session Replay and Heatmaps for Qualitative Context', duration: '17:10', isPreview: false },
        { id: 'l7', title: 'Turning Funnel Insights into Sprint Priorities', duration: '14:30', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Francesca Romano', role: 'Growth PM', rating: 5, date: '2 weeks ago', comment: 'The event taxonomy section is the most practical guide to analytics setup I have encountered.' },
      { id: 'r2', user: 'Kwame Boateng', role: 'Product Analyst', rating: 5, date: '1 month ago', comment: 'Identity resolution is usually glossed over. The thorough treatment here prevented several data integrity issues.' },
      { id: 'r3', user: 'Nina Johansson', role: 'Head of Growth', rating: 4, date: '3 weeks ago', comment: 'Session replay and heatmaps section added qualitative context that our pure analytics work was missing.' },
    ],
  },
  {
    title: 'Growth Hacking & Acquisition Experiments',
    description: 'Design, run, and measure growth experiments across acquisition channels using structured frameworks rather than random tactics.',
    image: '/assets/images/courses/growth-hacking-acquisition.png',
    slug: 'growth-hacking-acquisition-experiments',
    price: 59.00, rating: 4.7, reviewCount: 97, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 55m', sections: [
      { id: 's1', title: 'Growth Framework & Channel Strategy', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'The Growth Equation: Acquisition, Activation, Retention, Revenue', duration: '17:00', isPreview: true },
        { id: 'l2', title: 'Channel Analysis: Finding Your Highest-ROI Acquisition Sources', duration: '19:30', isPreview: true },
        { id: 'l3', title: 'Building a Growth Experiment Backlog', duration: '18:30', isPreview: false },
      ]},
      { id: 's2', title: 'Running & Measuring Experiments', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Landing Page Tests: Headline, CTA, and Social Proof', duration: '21:40', isPreview: false },
        { id: 'l5', title: 'Referral Loops and Viral Coefficient', duration: '19:20', isPreview: false },
        { id: 'l6', title: 'Measuring Attribution Across Channels', duration: '19:00', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Jason Park', role: 'Growth Lead', rating: 5, date: '2 weeks ago', comment: 'The experiment backlog framework replaced our ad-hoc growth tactics with a real system.' },
      { id: 'r2', user: 'Amira Khalil', role: 'Marketing Analyst', rating: 4, date: '1 month ago', comment: 'Viral coefficient section gave us a metric we could actually improve and measure.' },
      { id: 'r3', user: 'Felix Weber', role: 'Startup Founder', rating: 5, date: '3 weeks ago', comment: 'Practical and focused. No fluff, just frameworks that work for early-stage companies.' },
    ],
  },
  {
    title: 'Pricing Strategy & Monetization Models',
    description: 'Design pricing models that maximize revenue and customer lifetime value, covering value-based pricing, freemium, usage-based, and enterprise contracts.',
    image: '/assets/images/courses/pricing-strategy-monetization.png',
    slug: 'pricing-strategy-monetization-models',
    price: 65.00, rating: 4.8, reviewCount: 88, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 10m', sections: [
      { id: 's1', title: 'Pricing Principles & Models', lessonCount: 4, duration: '1h 10m', lessons: [
        { id: 'l1', title: 'Cost-Plus vs. Value-Based vs. Competitive Pricing', duration: '17:30', isPreview: true },
        { id: 'l2', title: 'Freemium Design: Conversion Triggers and Feature Gates', duration: '19:00', isPreview: true },
        { id: 'l3', title: 'Usage-Based Pricing: Models and Metering Strategies', duration: '18:20', isPreview: false },
        { id: 'l4', title: 'Tiered Plans and Good-Better-Best Architecture', duration: '15:10', isPreview: false },
      ]},
      { id: 's2', title: 'Pricing Research & Enterprise Contracts', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Willingness-to-Pay Research: Surveys and Van Westendorp', duration: '20:40', isPreview: false },
        { id: 'l6', title: 'Pricing Page Optimization and Conversion Testing', duration: '21:10', isPreview: false },
        { id: 'l7', title: 'Enterprise Contracts, Negotiation, and Discounting Policy', duration: '18:10', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Miguel Fernandez', role: 'Monetization PM', rating: 5, date: '2 weeks ago', comment: 'Van Westendorp pricing research section is rare and immediately applicable for B2B products.' },
      { id: 'r2', user: 'Yui Hashimoto', role: 'SaaS Founder', rating: 5, date: '1 month ago', comment: 'The freemium conversion triggers framework helped us double our paid conversion rate.' },
      { id: 'r3', user: 'Adaora Nwosu', role: 'Revenue Operations Lead', rating: 4, date: '3 weeks ago', comment: 'The enterprise discounting policy section is something most pricing courses ignore entirely.' },
    ],
  },
  {
    title: 'Onboarding UX & Activation Optimization',
    description: 'Design onboarding flows that guide new users to their first meaningful moment quickly, using progressive disclosure, checklists, and activation milestones.',
    image: '/assets/images/courses/onboarding-ux-activation.png',
    slug: 'onboarding-ux-activation-optimization',
    price: 49.00, rating: 4.7, reviewCount: 107, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 50m', sections: [
      { id: 's1', title: 'Onboarding Strategy & Activation Metrics', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Defining Your Activation Event and Time-to-Value', duration: '17:00', isPreview: true },
        { id: 'l2', title: 'Mapping the Onboarding Journey to Activation Milestones', duration: '20:30', isPreview: true },
        { id: 'l3', title: 'Progressive Disclosure: What to Show, When, and Why', duration: '17:30', isPreview: false },
      ]},
      { id: 's2', title: 'Onboarding Patterns & Optimization', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Interactive Walkthroughs, Tooltips, and Spotlights', duration: '18:40', isPreview: false },
        { id: 'l5', title: 'Setup Checklists, Progress Bars, and Celebration Moments', duration: '17:10', isPreview: false },
        { id: 'l6', title: 'Measuring Onboarding Completion and Iterating', duration: '19:10', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Kristina Berg', role: 'Product Designer', rating: 5, date: '2 weeks ago', comment: 'The activation event definition section changed how we measure onboarding success entirely.' },
      { id: 'r2', user: 'Chukwudi Okafor', role: 'Growth PM', rating: 4, date: '1 month ago', comment: 'Progressive disclosure framework is immediately applicable. Used it to simplify our six-step signup flow.' },
      { id: 'r3', user: 'Sofia Rodrigues', role: 'UX Researcher', rating: 5, date: '3 weeks ago', comment: 'The celebration moments section is a small thing that makes a big difference to retention. Well explained.' },
    ],
  },
  {
    title: 'Scrum Master Certification Prep',
    description: 'Prepare for the PSM I and CSM certifications by mastering Scrum theory, events, artifacts, and the Scrum Master role through practice questions and real scenarios.',
    image: '/assets/images/courses/scrum-master-certification.png',
    slug: 'scrum-master-certification-prep',
    price: 49.00, rating: 4.8, reviewCount: 162, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 20m', sections: [
      { id: 's1', title: 'Scrum Theory & Roles', lessonCount: 4, duration: '1h 20m', lessons: [
        { id: 'l1', title: 'Scrum Theory: Empiricism, Pillars, and Values', duration: '14:00', isPreview: true },
        { id: 'l2', title: 'The Scrum Team: Product Owner, Developers, Scrum Master', duration: '18:30', isPreview: true },
        { id: 'l3', title: 'The Scrum Master Accountabilities in Practice', duration: '21:00', isPreview: false },
        { id: 'l4', title: 'Common Misconceptions That Appear in Certification Exams', duration: '26:30', isPreview: false },
      ]},
      { id: 's2', title: 'Events, Artifacts & Practice Exam', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Scrum Events: Sprint, Planning, Review, Retrospective, Daily', duration: '24:00', isPreview: false },
        { id: 'l6', title: 'Scrum Artifacts: Product Goal, Sprint Goal, DoD', duration: '18:40', isPreview: false },
        { id: 'l7', title: '80-Question Practice Exam with Explanations', duration: '17:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Priya Rajan', role: 'Scrum Master', rating: 5, date: '2 weeks ago', comment: 'Passed PSM I with 94% first attempt. The practice exam explanations are outstanding.' },
      { id: 'r2', user: 'Tomasz Kowalski', role: 'Project Manager', rating: 5, date: '1 month ago', comment: 'The misconceptions section is exactly what exam preparation materials usually skip.' },
      { id: 'r3', user: 'Zainab Yusuf', role: 'Agile Coach', rating: 4, date: '3 weeks ago', comment: 'Well structured and clearly explained. Recommended to my entire coaching community.' },
    ],
  },
  {
    title: 'Kanban for Knowledge Work',
    description: 'Implement Kanban to improve flow, reduce work-in-progress, visualize bottlenecks, and create a sustainable pace for software development teams.',
    image: '/assets/images/courses/kanban-knowledge-work.png',
    slug: 'kanban-knowledge-work',
    price: 39.00, rating: 4.6, reviewCount: 78, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 45m', sections: [
      { id: 's1', title: 'Kanban Fundamentals', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l1', title: 'Kanban Principles: Visualization, WIP Limits, and Flow', duration: '15:20', isPreview: true },
        { id: 'l2', title: 'Designing Your First Kanban Board', duration: '17:40', isPreview: true },
        { id: 'l3', title: 'WIP Limits in Practice: Setting and Enforcing', duration: '17:00', isPreview: false },
      ]},
      { id: 's2', title: 'Flow Metrics & Continuous Improvement', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Cycle Time, Lead Time, and Throughput Metrics', duration: '19:30', isPreview: false },
        { id: 'l5', title: 'Cumulative Flow Diagrams and Identifying Bottlenecks', duration: '18:10', isPreview: false },
        { id: 'l6', title: 'Kanban Retrospectives and Evolutionary Change', duration: '17:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Lars Eriksson', role: 'Engineering Manager', rating: 5, date: '2 weeks ago', comment: 'The cumulative flow diagram section made bottleneck identification finally click for my team.' },
      { id: 'r2', user: 'Nneka Okonkwo', role: 'Product Manager', rating: 4, date: '1 month ago', comment: 'WIP limits in practice is the most useful section. Theory alone never convinced my team to actually use them.' },
      { id: 'r3', user: 'Hiroshi Suzuki', role: 'Agile Coach', rating: 5, date: '3 weeks ago', comment: 'The cycle time and lead time distinction is explained more clearly here than in any textbook I have read.' },
    ],
  },
  {
    title: 'Design Sprint Facilitation',
    description: 'Facilitate Design Sprints for cross-functional teams as a neutral facilitator, covering preparation, remote adaptations, and stakeholder buy-in.',
    image: '/assets/images/courses/design-sprint-facilitation.png',
    slug: 'design-sprint-facilitation',
    price: 55.00, rating: 4.7, reviewCount: 69, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '2h 00m', sections: [
      { id: 's1', title: 'Sprint Preparation & Facilitation Techniques', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l1', title: 'Choosing the Right Problem for a Sprint', duration: '18:00', isPreview: true },
        { id: 'l2', title: 'Setting Up the Room: Tools, Materials, and Logistics', duration: '20:30', isPreview: true },
        { id: 'l3', title: 'Facilitator Neutrality: Managing Opinions and HiPPOs', duration: '21:30', isPreview: false },
      ]},
      { id: 's2', title: 'Remote Sprints & Stakeholder Management', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Running a Remote Design Sprint with Miro and Zoom', duration: '24:00', isPreview: false },
        { id: 'l5', title: 'Keeping Energy and Focus Across Five Long Days', duration: '17:30', isPreview: false },
        { id: 'l6', title: 'Presenting Sprint Results to Get Organizational Buy-In', duration: '18:30', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Isabela Ferreira', role: 'Innovation Facilitator', rating: 5, date: '2 weeks ago', comment: 'The HiPPO management section is invaluable. Gave me specific techniques not just vague advice.' },
      { id: 'r2', user: 'Samuel Adjei', role: 'Design Lead', rating: 4, date: '1 month ago', comment: 'Remote sprint section was exactly what I needed. The Miro templates alone are worth the price.' },
      { id: 'r3', user: 'Mia Sørensen', role: 'UX Strategist', rating: 5, date: '3 weeks ago', comment: 'The buy-in presentation framework turned a sprint result into an approved project budget.' },
    ],
  },
  {
    title: 'Building Your Product Portfolio',
    description: 'Create a compelling product portfolio with case studies that demonstrate your impact, decision-making, and product thinking to hiring managers and potential clients.',
    image: '/assets/images/courses/product-portfolio-building.png',
    slug: 'building-product-portfolio',
    price: 29.00, rating: 4.5, reviewCount: 134, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 40m', sections: [
      { id: 's1', title: 'Portfolio Strategy & Case Study Structure', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l1', title: 'What PMs and Hiring Managers Actually Look For', duration: '14:20', isPreview: true },
        { id: 'l2', title: 'Structuring a Product Case Study: Situation, Insight, Action, Result', duration: '17:40', isPreview: true },
        { id: 'l3', title: 'Selecting and Framing Your Best Projects', duration: '18:00', isPreview: false },
      ]},
      { id: 's2', title: 'Presentation & Online Presence', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l4', title: 'Portfolio Platform Choice: Notion, Webflow, or Personal Site', duration: '15:20', isPreview: false },
        { id: 'l5', title: 'Quantifying Impact When You Lack Perfect Metrics', duration: '17:30', isPreview: false },
        { id: 'l6', title: 'LinkedIn and Resume Alignment for PM Roles', duration: '17:10', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Temi Adeyemi', role: 'Aspiring PM', rating: 5, date: '2 weeks ago', comment: 'Got my first PM interview call within two weeks of rebuilding my portfolio following this course.' },
      { id: 'r2', user: 'Chen Wei', role: 'Product Analyst', rating: 4, date: '1 month ago', comment: 'Quantifying impact without perfect metrics section is exactly what career changers need.' },
      { id: 'r3', user: 'Mariana Costa', role: 'UX Designer transitioning to PM', rating: 5, date: '3 weeks ago', comment: 'Very honest about what interviewers want. No fluff, no filler.' },
    ],
  },
  {
    title: 'AI Tools for Product Managers',
    description: 'Use AI tools to accelerate research synthesis, PRD writing, user story generation, competitive analysis, and stakeholder communication without losing critical thinking.',
    image: '/assets/images/courses/ai-tools-product-managers.png',
    slug: 'ai-tools-product-managers',
    price: 45.00, rating: 4.8, reviewCount: 148, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 05m', sections: [
      { id: 's1', title: 'AI for Discovery & Documentation', lessonCount: 4, duration: '1h 10m', lessons: [
        { id: 'l1', title: 'AI Research Synthesis: Turning Interview Notes into Insights', duration: '19:20', isPreview: true },
        { id: 'l2', title: 'PRD Drafting with AI: Prompts, Structures, and Review', duration: '18:40', isPreview: true },
        { id: 'l3', title: 'User Story and Acceptance Criteria Generation', duration: '17:30', isPreview: false },
        { id: 'l4', title: 'Competitive Analysis Automation with AI', duration: '14:30', isPreview: false },
      ]},
      { id: 's2', title: 'AI Communication & Critical Thinking', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l5', title: 'Stakeholder Update Drafts and Email Automation', duration: '17:50', isPreview: false },
        { id: 'l6', title: 'Maintaining Critical Thinking While Using AI Output', duration: '18:20', isPreview: false },
        { id: 'l7', title: 'Building a Personal AI Workflow for PM Tasks', duration: '19:10', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Akinola Oladipo', role: 'Product Manager', rating: 5, date: '2 weeks ago', comment: 'The research synthesis prompts alone save me four hours every discovery cycle.' },
      { id: 'r2', user: 'Hana Park', role: 'Senior PM', rating: 5, date: '1 month ago', comment: 'Critical thinking section is rare and essential. Most AI courses skip the review step entirely.' },
      { id: 'r3', user: 'Erik Lindqvist', role: 'Group PM', rating: 4, date: '3 weeks ago', comment: 'Building a personal AI workflow was a great capstone section. Immediately put it into practice.' },
    ],
  },
  {
    title: 'Roadmap Prioritization: RICE, MoSCoW & ICE',
    description: 'Build product roadmaps that reflect real strategic priorities by mastering multiple prioritization frameworks and knowing when to apply each one.',
    image: '/assets/images/courses/roadmap-prioritization-frameworks.png',
    slug: 'roadmap-prioritization-rice-moscow-ice',
    price: 39.00, rating: 4.7, reviewCount: 117, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 50m', sections: [
      { id: 's1', title: 'Prioritization Frameworks', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'RICE Scoring: Reach, Impact, Confidence, Effort Explained', duration: '18:30', isPreview: true },
        { id: 'l2', title: 'MoSCoW: Must Have, Should Have, Could Have, Won\'t Have', duration: '17:00', isPreview: true },
        { id: 'l3', title: 'ICE Scoring and When to Use It Instead of RICE', duration: '19:30', isPreview: false },
      ]},
      { id: 's2', title: 'Roadmap Building & Stakeholder Alignment', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Opportunity Scoring and Value vs. Effort Matrices', duration: '20:10', isPreview: false },
        { id: 'l5', title: 'Now-Next-Later Roadmap Format and Communication', duration: '18:40', isPreview: false },
        { id: 'l6', title: 'Getting Stakeholder Buy-In on Prioritization Decisions', duration: '17:10', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Olumide Falaye', role: 'VP of Product', rating: 5, date: '2 weeks ago', comment: 'The comparison between RICE and ICE is the most honest treatment of these frameworks I have seen.' },
      { id: 'r2', user: 'Valentina Gomez', role: 'Product Manager', rating: 4, date: '1 month ago', comment: 'Now-Next-Later roadmap section resolved a recurring argument we had with our exec team.' },
      { id: 'r3', user: 'Luca Martinelli', role: 'Group PM', rating: 5, date: '3 weeks ago', comment: 'The opportunity scoring matrix is a practical and defensible way to align engineering and design.' },
    ],
  },
];
