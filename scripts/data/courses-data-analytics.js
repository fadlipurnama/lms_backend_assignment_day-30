export const dataAnalyticsCourses = [
  {
    title: 'Python for Data Analysis & Visualization',
    description: 'Master data manipulation with pandas and NumPy, then create compelling visualizations using Matplotlib and Seaborn.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809423/python-data-analysis.png',
    slug: 'python-data-analysis-visualization',
    price: 89.00, rating: 4.9, reviewCount: 284, featured: true,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 20m', sections: [
      { id: 's1', title: 'Data Manipulation with pandas & NumPy', lessonCount: 4, duration: '1h 15m', lessons: [
        { id: 'l1', title: 'Setting Up Your Python Data Environment', duration: '08:24', isPreview: true },
        { id: 'l2', title: 'pandas DataFrames: Loading and Exploring Data', duration: '12:10', isPreview: true },
        { id: 'l3', title: 'Data Cleaning: Handling Missing Values and Duplicates', duration: '14:35', isPreview: false },
        { id: 'l4', title: 'Aggregations, GroupBy, and Pivot Tables', duration: '16:48', isPreview: false },
      ]},
      { id: 's2', title: 'Data Visualization with Matplotlib & Seaborn', lessonCount: 3, duration: '1h 05m', lessons: [
        { id: 'l5', title: 'Matplotlib Fundamentals: Figures, Axes, and Plots', duration: '11:20', isPreview: false },
        { id: 'l6', title: 'Statistical Plots with Seaborn', duration: '13:05', isPreview: false },
        { id: 'l7', title: 'Building a Complete Exploratory Data Analysis Report', duration: '19:42', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Amara Osei', role: 'Business Analyst', rating: 5, date: '2 weeks ago', comment: 'The pandas section alone is worth the price. Clear explanations and real datasets.' },
      { id: 'r2', user: 'Lin Wei', role: 'Data Analyst', rating: 5, date: '1 month ago', comment: 'The visualization section changed how I present findings to stakeholders.' },
      { id: 'r3', user: 'Carla Mendes', role: 'Marketing Analyst', rating: 5, date: '3 weeks ago', comment: 'Went from zero Python to producing full EDA reports in four weeks.' },
    ],
  },
  {
    title: 'SQL & Business Intelligence Analytics',
    description: 'Learn SQL from the ground up and apply it to real business intelligence workflows. Write queries that answer the questions executives actually ask.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809428/sql-business-intelligence.png',
    slug: 'sql-business-intelligence-analytics',
    price: 69.00, rating: 4.8, reviewCount: 231, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 05m', sections: [
      { id: 's1', title: 'SQL Foundations for Business Analysis', lessonCount: 4, duration: '1h 05m', lessons: [
        { id: 'l1', title: 'Relational Databases and the SQL Query Model', duration: '09:15', isPreview: true },
        { id: 'l2', title: 'SELECT, WHERE, GROUP BY, and HAVING', duration: '13:40', isPreview: true },
        { id: 'l3', title: 'JOINs: Combining Tables for Business Insights', duration: '15:22', isPreview: false },
        { id: 'l4', title: 'Subqueries and Common Table Expressions', duration: '14:55', isPreview: false },
      ]},
      { id: 's2', title: 'BI Dashboards and Reporting', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Connecting SQL to BI Tools (Metabase / Looker Studio)', duration: '10:30', isPreview: false },
        { id: 'l6', title: 'Designing KPI Dashboards for Business Stakeholders', duration: '17:08', isPreview: false },
        { id: 'l7', title: 'Automating Scheduled Reports and Alerts', duration: '12:50', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Tomás Herrera', role: 'Operations Analyst', rating: 5, date: '2 weeks ago', comment: 'Every query is tied back to a real business question. Stopped writing queries nobody uses.' },
      { id: 'r2', user: 'Priya Nair', role: 'BI Developer', rating: 5, date: '1 month ago', comment: 'Deployed my first Metabase dashboard the day after completing the BI section.' },
      { id: 'r3', user: 'Søren Madsen', role: 'Finance Analyst', rating: 4, date: '3 weeks ago', comment: 'Solid foundations and great pacing.' },
    ],
  },
  {
    title: 'Statistics & Probability for Data Analysts',
    description: 'Build the statistical intuition that separates good analysts from great ones, covering distributions, hypothesis testing, and regression without getting lost in pure theory.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809429/statistics-probability.png',
    slug: 'statistics-probability-data-analysts',
    price: 59.00, rating: 4.7, reviewCount: 178, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 50m', sections: [
      { id: 's1', title: 'Descriptive Statistics and Probability', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Measures of Central Tendency and Spread', duration: '10:12', isPreview: true },
        { id: 'l2', title: 'Probability Distributions: Normal, Binomial, Poisson', duration: '14:38', isPreview: true },
        { id: 'l3', title: 'Sampling, Estimation, and Confidence Intervals', duration: '13:55', isPreview: false },
      ]},
      { id: 's2', title: 'Inferential Statistics in Practice', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Hypothesis Testing: t-tests, Chi-square, ANOVA', duration: '16:20', isPreview: false },
        { id: 'l5', title: 'Correlation vs. Causation and Regression Basics', duration: '15:04', isPreview: false },
        { id: 'l6', title: 'Interpreting Results and Communicating Uncertainty', duration: '11:45', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Yuki Tanaka', role: 'Product Analyst', rating: 5, date: '2 weeks ago', comment: 'I finally understand p-values and when NOT to trust them.' },
      { id: 'r2', user: 'Fatima Al-Rashid', role: 'Research Analyst', rating: 5, date: '1 month ago', comment: 'Brilliant balance of rigor and accessibility.' },
      { id: 'r3', user: 'Kwame Asante', role: 'Data Analyst', rating: 4, date: '3 weeks ago', comment: 'Well structured. The confidence intervals section took two watches but the visuals helped.' },
    ],
  },
  {
    title: 'Machine Learning Fundamentals with Python',
    description: 'Understand how machine learning models work by building them from scratch with scikit-learn before applying them to real prediction tasks.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809415/machine-learning-fundamentals.png',
    slug: 'machine-learning-fundamentals-python',
    price: 89.00, rating: 4.8, reviewCount: 203, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 20m', sections: [
      { id: 's1', title: 'Supervised Learning Essentials', lessonCount: 4, duration: '1h 20m', lessons: [
        { id: 'l1', title: 'The ML Workflow: Data to Prediction', duration: '09:50', isPreview: true },
        { id: 'l2', title: 'Linear and Logistic Regression from Scratch', duration: '17:30', isPreview: true },
        { id: 'l3', title: 'Decision Trees and Random Forests', duration: '16:14', isPreview: false },
        { id: 'l4', title: 'Model Evaluation: Cross-Validation and Metrics', duration: '14:08', isPreview: false },
      ]},
      { id: 's2', title: 'Unsupervised Learning and Model Deployment', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'K-Means Clustering and Dimensionality Reduction (PCA)', duration: '15:22', isPreview: false },
        { id: 'l6', title: 'Hyperparameter Tuning with Grid Search', duration: '13:40', isPreview: false },
        { id: 'l7', title: 'Saving and Serving Models with joblib and Flask', duration: '18:05', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Diego Ruiz', role: 'Junior Data Scientist', rating: 5, date: '2 weeks ago', comment: 'The end-to-end project with deployment was the portfolio piece that sealed the interview.' },
      { id: 'r2', user: 'Nadia Petrova', role: 'Data Analyst', rating: 5, date: '1 month ago', comment: 'The intuition-first approach made every algorithm feel logical rather than magical.' },
      { id: 'r3', user: 'James Okafor', role: 'Software Engineer', rating: 4, date: '3 weeks ago', comment: 'Great breadth of topics. The foundations are rock-solid.' },
    ],
  },
  {
    title: 'Data Visualization & Storytelling',
    description: 'Turn raw numbers into narratives that drive decisions, covering chart selection, color theory, and presentation design.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809402/data-visualization-storytelling.png',
    slug: 'data-visualization-storytelling',
    price: 49.00, rating: 4.8, reviewCount: 159, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 50m', sections: [
      { id: 's1', title: 'Principles of Effective Data Visualization', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Choosing the Right Chart for Your Data', duration: '10:45', isPreview: true },
        { id: 'l2', title: 'Color Theory and Accessibility in Dataviz', duration: '09:30', isPreview: true },
        { id: 'l3', title: 'Eliminating Chart Junk and Cognitive Overload', duration: '11:18', isPreview: false },
      ]},
      { id: 's2', title: 'Storytelling and Presentation', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Building a Data Narrative: Beginning, Middle, End', duration: '13:52', isPreview: false },
        { id: 'l5', title: 'Designing Slide Decks for Executive Audiences', duration: '15:10', isPreview: false },
        { id: 'l6', title: 'Live Practice: Critiquing and Rebuilding Bad Charts', duration: '20:04', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Ingrid Svensson', role: 'Data Journalist', rating: 5, date: '2 weeks ago', comment: 'The chart critique sessions are worth the entire course fee.' },
      { id: 'r2', user: 'Rahul Sharma', role: 'Analytics Manager', rating: 5, date: '1 month ago', comment: 'My team presentations went from being skipped to being the highlight of our monthly review.' },
      { id: 'r3', user: 'Chiara Rossi', role: 'UX Researcher', rating: 5, date: '3 weeks ago', comment: 'The accessibility module was eye-opening. Never considered color-blind viewers before.' },
    ],
  },
  {
    title: 'Interactive Dashboards & BI Tools',
    description: 'Build production-ready interactive dashboards using Tableau, Power BI, and Plotly Dash, and learn when to use each tool.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809412/interactive-dashboards-bi.png',
    slug: 'interactive-dashboards-bi-tools',
    price: 79.00, rating: 4.7, reviewCount: 142, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 20m', sections: [
      { id: 's1', title: 'Tableau and Power BI Essentials', lessonCount: 4, duration: '1h 20m', lessons: [
        { id: 'l1', title: 'Tableau Desktop: Connecting Data and Building Views', duration: '13:20', isPreview: true },
        { id: 'l2', title: 'Power BI: Data Modeling with DAX', duration: '15:44', isPreview: true },
        { id: 'l3', title: 'Filters, Parameters, and User Interactivity', duration: '12:36', isPreview: false },
        { id: 'l4', title: 'Publishing and Sharing Dashboards Securely', duration: '09:58', isPreview: false },
      ]},
      { id: 's2', title: 'Code-Driven Dashboards with Plotly Dash', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Plotly Dash Architecture and Callbacks', duration: '14:22', isPreview: false },
        { id: 'l6', title: 'Building a Real-Time Sales Dashboard', duration: '21:15', isPreview: false },
        { id: 'l7', title: 'Deploying Dash Apps to Heroku and AWS', duration: '16:30', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Olumide Adeyemi', role: 'BI Analyst', rating: 5, date: '2 weeks ago', comment: 'Three different tools in one course and each section is thorough.' },
      { id: 'r2', user: 'Elena Volkov', role: 'Product Manager', rating: 4, date: '1 month ago', comment: 'Excellent breadth. The Dash deployment section was most valuable.' },
      { id: 'r3', user: 'Min-jun Lee', role: 'Data Engineer', rating: 5, date: '3 weeks ago', comment: 'The DAX module alone would justify the full price.' },
    ],
  },
  {
    title: 'ETL Pipelines & Data Automation with Python',
    description: 'Design and build reliable extract-transform-load pipelines using Python, Apache Airflow, and cloud storage, then automate them to run on a schedule.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809407/etl-pipelines-automation.png',
    slug: 'etl-pipelines-data-automation-python',
    price: 79.00, rating: 4.7, reviewCount: 112, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 20m', sections: [
      { id: 's1', title: 'Building ETL Pipelines with Python', lessonCount: 4, duration: '1h 20m', lessons: [
        { id: 'l1', title: 'ETL vs. ELT: Choosing the Right Pattern', duration: '08:40', isPreview: true },
        { id: 'l2', title: 'Extracting Data from APIs, Databases, and Files', duration: '14:55', isPreview: true },
        { id: 'l3', title: 'Transforming Data with pandas and dbt', duration: '17:20', isPreview: false },
        { id: 'l4', title: 'Loading to PostgreSQL and Cloud Data Warehouses', duration: '15:10', isPreview: false },
      ]},
      { id: 's2', title: 'Orchestration and Scheduling with Airflow', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Apache Airflow: DAGs, Tasks, and Operators', duration: '16:34', isPreview: false },
        { id: 'l6', title: 'Error Handling, Retries, and Alerting', duration: '13:12', isPreview: false },
        { id: 'l7', title: 'Deploying Airflow on Docker and AWS MWAA', duration: '19:48', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Arjun Mehta', role: 'Data Engineer', rating: 5, date: '2 weeks ago', comment: 'The Airflow section is the clearest introduction to DAGs I have found anywhere.' },
      { id: 'r2', user: 'Sophie Laurent', role: 'Analytics Engineer', rating: 5, date: '1 month ago', comment: 'Went from manual Excel exports to fully automated pipelines in three weeks.' },
      { id: 'r3', user: 'Brendan O\'Sullivan', role: 'Backend Developer', rating: 4, date: '3 weeks ago', comment: 'Solid engineering practices throughout.' },
    ],
  },
  {
    title: 'Natural Language Processing Basics',
    description: 'Learn how computers read text: from tokenization and TF-IDF through sentiment analysis and named entity recognition, all implemented in Python with NLTK and spaCy.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809417/natural-language-processing.png',
    slug: 'natural-language-processing-basics',
    price: 69.00, rating: 4.6, reviewCount: 98, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 55m', sections: [
      { id: 's1', title: 'Text Preprocessing and Feature Extraction', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Tokenization, Stemming, and Lemmatization', duration: '10:55', isPreview: true },
        { id: 'l2', title: 'Bag of Words, TF-IDF, and Word Embeddings', duration: '14:20', isPreview: true },
        { id: 'l3', title: 'Named Entity Recognition with spaCy', duration: '13:08', isPreview: false },
      ]},
      { id: 's2', title: 'Applied NLP Models', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Sentiment Analysis with Logistic Regression', duration: '15:40', isPreview: false },
        { id: 'l5', title: 'Topic Modeling with LDA', duration: '14:28', isPreview: false },
        { id: 'l6', title: 'Fine-Tuning a Pre-Trained BERT Model for Classification', duration: '22:14', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Hassan Al-Farsi', role: 'NLP Researcher', rating: 5, date: '2 weeks ago', comment: 'The jump from TF-IDF to BERT in one course is ambitious but the pacing makes it feel natural.' },
      { id: 'r2', user: 'Gabriela Torres', role: 'Data Scientist', rating: 4, date: '1 month ago', comment: 'Very clear walkthrough of spaCy. Every model is properly evaluated.' },
      { id: 'r3', user: 'Takeshi Yamamoto', role: 'Software Engineer', rating: 5, date: '3 weeks ago', comment: 'Best NLP primer I have found. Running sentiment analysis on my own data by lesson five.' },
    ],
  },
  {
    title: 'A/B Testing & Experimentation for Products',
    description: 'Run statistically sound A/B tests covering experiment design, sample size calculation, and avoiding common mistakes that lead to false positives.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809396/ab-testing-experimentation.png',
    slug: 'ab-testing-experimentation-products',
    price: 59.00, rating: 4.8, reviewCount: 167, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 55m', sections: [
      { id: 's1', title: 'Experiment Design and Statistics', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Hypothesis Formulation and Metric Selection', duration: '11:35', isPreview: true },
        { id: 'l2', title: 'Sample Size Calculation and Statistical Power', duration: '13:50', isPreview: true },
        { id: 'l3', title: 'Running the Test: Randomization and Guardrail Metrics', duration: '12:40', isPreview: false },
      ]},
      { id: 's2', title: 'Analysis and Decision-Making', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Interpreting Results: p-values, Confidence Intervals, and Effect Sizes', duration: '16:22', isPreview: false },
        { id: 'l5', title: 'Common Pitfalls: Peeking, Multiple Testing, and Simpson\'s Paradox', duration: '14:10', isPreview: false },
        { id: 'l6', title: 'Moving from Test Results to Product Decisions', duration: '13:04', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Mia Johansson', role: 'Growth Analyst', rating: 5, date: '2 weeks ago', comment: 'The peeking problem section saved our team from a major false positive last quarter.' },
      { id: 'r2', user: 'Rohan Kapoor', role: 'Product Manager', rating: 5, date: '1 month ago', comment: 'I finally understand what my data science colleagues mean when they talk about power and significance.' },
      { id: 'r3', user: 'Anastasia Kovalenko', role: 'CRO Specialist', rating: 5, date: '3 weeks ago', comment: 'The best A/B testing resource I have found. Treats practitioners as intelligent adults.' },
    ],
  },
  {
    title: 'Cohort Analysis & Retention Metrics',
    description: 'Build cohort tables from raw event data, track retention curves, and diagnose the moments where users disengage using SQL and Python.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809400/cohort-analysis-retention.png',
    slug: 'cohort-analysis-retention-metrics',
    price: 49.00, rating: 4.6, reviewCount: 88, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 55m', sections: [
      { id: 's1', title: 'Building Cohort Tables from Event Data', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'What Is a Cohort and Why Retention Matters', duration: '08:12', isPreview: true },
        { id: 'l2', title: 'Writing Cohort SQL with Window Functions', duration: '15:44', isPreview: true },
        { id: 'l3', title: 'Visualizing Retention Heatmaps in Python', duration: '13:30', isPreview: false },
      ]},
      { id: 's2', title: 'Advanced Retention Analysis', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Behavioral Cohorts: Segmenting by Action', duration: '14:18', isPreview: false },
        { id: 'l5', title: 'Churn Prediction with Survival Analysis', duration: '17:52', isPreview: false },
        { id: 'l6', title: 'Connecting Retention Insights to Product Roadmaps', duration: '11:06', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Damilola Akinwale', role: 'Growth Data Analyst', rating: 5, date: '2 weeks ago', comment: 'The SQL cohort section is hands-down the clearest explanation I have ever seen.' },
      { id: 'r2', user: 'Yuna Park', role: 'Product Analyst', rating: 4, date: '1 month ago', comment: 'The survival analysis module introduced me to a technique I now use every sprint.' },
      { id: 'r3', user: 'Marco Ferreira', role: 'Head of Analytics', rating: 5, date: '3 weeks ago', comment: 'Every startup analytics team should take this course before shipping their first retention dashboard.' },
    ],
  },
  {
    title: 'Feature Engineering for Tabular Data',
    description: 'Transform raw tabular features into inputs that make machine learning models measurably more accurate, covering encoding strategies, interaction terms, and leakage prevention.',
    image: '/assets/images/courses/feature-engineering-tabular.png',
    slug: 'feature-engineering-tabular-data',
    price: 69.00, rating: 4.7, reviewCount: 76, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 05m', sections: [
      { id: 's1', title: 'Encoding and Transformations', lessonCount: 4, duration: '1h 05m', lessons: [
        { id: 'l1', title: 'Categorical Encoding: One-Hot, Ordinal, Target Encoding', duration: '13:44', isPreview: true },
        { id: 'l2', title: 'Numerical Transformations: Scaling, Log, and Binning', duration: '12:18', isPreview: true },
        { id: 'l3', title: 'Datetime Features: Extracting Seasonality and Trends', duration: '11:30', isPreview: false },
        { id: 'l4', title: 'Interaction Features and Polynomial Expansion', duration: '14:02', isPreview: false },
      ]},
      { id: 's2', title: 'Feature Selection and Leakage Prevention', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Filter, Wrapper, and Embedded Feature Selection Methods', duration: '15:36', isPreview: false },
        { id: 'l6', title: 'Detecting and Preventing Data Leakage', duration: '13:22', isPreview: false },
        { id: 'l7', title: 'End-to-End Feature Pipeline with scikit-learn Pipelines', duration: '20:08', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Siddharth Rao', role: 'ML Engineer', rating: 5, date: '2 weeks ago', comment: 'The leakage prevention section is gold. Caught a leakage bug in production code the same day.' },
      { id: 'r2', user: 'Alicia Moreau', role: 'Data Scientist', rating: 5, date: '1 month ago', comment: 'scikit-learn Pipelines now something I use daily.' },
      { id: 'r3', user: 'Felix Obi', role: 'Kaggle Grandmaster', rating: 4, date: '3 weeks ago', comment: 'Solid coverage of the most impactful techniques.' },
    ],
  },
  {
    title: 'Building LLM Applications with RAG',
    description: 'Build retrieval-augmented generation systems that give large language models access to your own documents, cutting hallucinations and enabling domain-specific Q&A at scale.',
    image: '/assets/images/courses/llm-applications-rag.png',
    slug: 'building-llm-applications-rag',
    price: 99.00, rating: 4.9, reviewCount: 215, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 20m', sections: [
      { id: 's1', title: 'RAG Foundations', lessonCount: 4, duration: '1h 20m', lessons: [
        { id: 'l1', title: 'How RAG Works: Embedding, Retrieval, and Generation', duration: '11:28', isPreview: true },
        { id: 'l2', title: 'Setting Up OpenAI, LangChain, and Pinecone', duration: '09:52', isPreview: true },
        { id: 'l3', title: 'Chunking Strategies for Documents and PDFs', duration: '14:16', isPreview: false },
        { id: 'l4', title: 'Building a Document Q&A App in 30 Minutes', duration: '28:44', isPreview: false },
      ]},
      { id: 's2', title: 'Advanced RAG Patterns', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Hybrid Search: Dense + Sparse Retrieval', duration: '16:10', isPreview: false },
        { id: 'l6', title: 'Re-ranking and Query Expansion for Better Retrieval', duration: '15:38', isPreview: false },
        { id: 'l7', title: 'Evaluating RAG Quality with RAGAS', duration: '18:22', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Kevin O\'Brien', role: 'AI Solutions Architect', rating: 5, date: '2 weeks ago', comment: 'Shipped a document Q&A tool for a client using exactly this stack the week after finishing.' },
      { id: 'r2', user: 'Zainab Mohammed', role: 'ML Engineer', rating: 5, date: '1 month ago', comment: 'The best LLM application course available right now.' },
      { id: 'r3', user: 'Park Ji-ho', role: 'Backend Engineer', rating: 5, date: '3 weeks ago', comment: 'From curious about RAG to deploying a production system in two weeks.' },
    ],
  },
  {
    title: 'AI Agents & Multi-Step Automation',
    description: 'Build autonomous AI agents that plan, use tools, and complete multi-step tasks without human hand-holding, using LangChain Agents and OpenAI function calling.',
    image: '/assets/images/courses/ai-agents-automation.png',
    slug: 'ai-agents-multi-step-automation',
    price: 99.00, rating: 4.8, reviewCount: 174, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 25m', sections: [
      { id: 's1', title: 'Agent Foundations and Tool Use', lessonCount: 4, duration: '1h 25m', lessons: [
        { id: 'l1', title: 'What Makes an Agent: Planning, Memory, and Actions', duration: '10:44', isPreview: true },
        { id: 'l2', title: 'OpenAI Function Calling and Tool Schemas', duration: '13:36', isPreview: true },
        { id: 'l3', title: 'Building a ReAct Agent with LangChain', duration: '19:20', isPreview: false },
        { id: 'l4', title: 'Giving Agents Web Search, Code Execution, and APIs', duration: '16:58', isPreview: false },
      ]},
      { id: 's2', title: 'Multi-Agent Systems and Production Concerns', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Multi-Agent Architectures with LangGraph', duration: '20:14', isPreview: false },
        { id: 'l6', title: 'Memory: Short-Term, Long-Term, and Episodic', duration: '14:30', isPreview: false },
        { id: 'l7', title: 'Safety, Guardrails, and Monitoring in Production', duration: '15:48', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Lena Fischer', role: 'AI Engineer', rating: 5, date: '2 weeks ago', comment: 'The multi-agent section is the most practical I have seen anywhere.' },
      { id: 'r2', user: 'Isaac Mensah', role: 'Full-Stack Developer', rating: 5, date: '1 month ago', comment: 'Built a research automation agent that saves me four hours a week.' },
      { id: 'r3', user: 'Valentina Cruz', role: 'Data Scientist', rating: 4, date: '3 weeks ago', comment: 'Excellent content. The safety and guardrails section is unique — most courses ignore it.' },
    ],
  },
  {
    title: 'Web Scraping & Structured Data Extraction',
    description: 'Extract structured data from any website using Python, Requests, BeautifulSoup, and Playwright, then store it cleanly for downstream analysis.',
    image: '/assets/images/courses/web-scraping-data-extraction.png',
    slug: 'web-scraping-structured-data-extraction',
    price: 49.00, rating: 4.6, reviewCount: 130, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 50m', sections: [
      { id: 's1', title: 'Static Page Scraping with BeautifulSoup', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'HTTP Basics and Inspecting Pages with DevTools', duration: '09:18', isPreview: true },
        { id: 'l2', title: 'Parsing HTML with BeautifulSoup: CSS Selectors and XPath', duration: '13:44', isPreview: true },
        { id: 'l3', title: 'Scraping Paginated Listings and Building a Spider', duration: '15:22', isPreview: false },
      ]},
      { id: 's2', title: 'Dynamic Pages and Production Scrapers', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Browser Automation with Playwright for JS-Rendered Content', duration: '17:50', isPreview: false },
        { id: 'l5', title: 'Handling CAPTCHAs, Rate Limits, and Rotating Proxies', duration: '14:36', isPreview: false },
        { id: 'l6', title: 'Storing Scraped Data in PostgreSQL and Exporting to CSV', duration: '12:04', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Nizhoni Runningwater', role: 'Data Journalist', rating: 5, date: '2 weeks ago', comment: 'Playwright unlocked every site that had blocked my Requests-based scrapers.' },
      { id: 'r2', user: 'Emre Yilmaz', role: 'E-commerce Analyst', rating: 4, date: '1 month ago', comment: 'The rotating proxy techniques are explained honestly including ethical and legal considerations.' },
      { id: 'r3', user: 'Chidi Eze', role: 'Freelance Data Analyst', rating: 5, date: '3 weeks ago', comment: 'Charged my first freelance scraping client three times my usual rate after completing this.' },
    ],
  },
  {
    title: 'Advanced SQL: Window Functions & CTEs',
    description: 'Master window functions, recursive CTEs, and query optimization strategies that make complex analytical SQL readable and fast.',
    image: '/assets/images/courses/advanced-sql-window-cte.png',
    slug: 'advanced-sql-window-functions-ctes',
    price: 59.00, rating: 4.9, reviewCount: 198, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 05m', sections: [
      { id: 's1', title: 'Window Functions In Depth', lessonCount: 4, duration: '1h 05m', lessons: [
        { id: 'l1', title: 'OVER, PARTITION BY, and ORDER BY Explained', duration: '12:40', isPreview: true },
        { id: 'l2', title: 'Ranking Functions: ROW_NUMBER, RANK, DENSE_RANK, NTILE', duration: '11:58', isPreview: true },
        { id: 'l3', title: 'Running Totals, Moving Averages, and LAG/LEAD', duration: '14:34', isPreview: false },
        { id: 'l4', title: 'FIRST_VALUE, LAST_VALUE, and Frame Clauses', duration: '13:12', isPreview: false },
      ]},
      { id: 's2', title: 'CTEs, Recursion, and Query Optimization', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Common Table Expressions: Structure and Readability', duration: '10:46', isPreview: false },
        { id: 'l6', title: 'Recursive CTEs for Hierarchical Data', duration: '16:28', isPreview: false },
        { id: 'l7', title: 'EXPLAIN ANALYZE: Reading Query Plans and Fixing Slow Queries', duration: '19:04', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Olga Kravchuk', role: 'Senior Data Analyst', rating: 5, date: '2 weeks ago', comment: 'The window function section is the definitive reference. I bookmarked the frame clauses lesson.' },
      { id: 'r2', user: 'Aarav Joshi', role: 'Analytics Engineer', rating: 5, date: '1 month ago', comment: 'This course made my slowest query 40x faster the same day I watched that lesson.' },
      { id: 'r3', user: 'Thabo Dlamini', role: 'Database Developer', rating: 5, date: '3 weeks ago', comment: 'Recursive CTEs for org chart hierarchies — a perfect real-world example.' },
    ],
  },
  {
    title: 'Data Quality & Pipeline Monitoring',
    description: 'Build the observability layer your data pipelines are missing: automated data quality checks, freshness monitoring, schema drift detection, and alerting.',
    image: '/assets/images/courses/data-quality-pipeline-monitoring.png',
    slug: 'data-quality-pipeline-monitoring',
    price: 69.00, rating: 4.7, reviewCount: 85, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 05m', sections: [
      { id: 's1', title: 'Data Quality Checks and Validation', lessonCount: 4, duration: '1h 05m', lessons: [
        { id: 'l1', title: 'What Is Data Quality and Why Pipelines Fail Silently', duration: '09:04', isPreview: true },
        { id: 'l2', title: 'Writing Expectations with Great Expectations', duration: '15:30', isPreview: true },
        { id: 'l3', title: 'Schema Tests and Source Freshness in dbt', duration: '13:48', isPreview: false },
        { id: 'l4', title: 'Detecting Statistical Anomalies with Z-Score and IQR', duration: '12:22', isPreview: false },
      ]},
      { id: 's2', title: 'Monitoring, Alerting, and Incident Response', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Data Observability: Lineage, Freshness, and Volume Metrics', duration: '14:16', isPreview: false },
        { id: 'l6', title: 'Setting Up Slack and PagerDuty Alerts for Pipeline Failures', duration: '11:40', isPreview: false },
        { id: 'l7', title: 'Building a Data Incident Runbook and On-Call Process', duration: '13:58', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Ravi Subramaniam', role: 'Data Platform Engineer', rating: 5, date: '2 weeks ago', comment: 'Up and running with real checks in under an hour with Great Expectations.' },
      { id: 'r2', user: 'Franziska Bauer', role: 'Analytics Engineer', rating: 5, date: '1 month ago', comment: 'dbt source freshness tests caught three production incidents for us this month.' },
      { id: 'r3', user: 'Carlos Mendoza', role: 'Data Infrastructure Lead', rating: 4, date: '3 weeks ago', comment: 'The incident runbook section is unique. Never seen a data course address the human process side.' },
    ],
  },
];
