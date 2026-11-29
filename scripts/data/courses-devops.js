export const devOpsCourses = [
  {
    title: 'Git, GitHub & Modern Developer Workflows',
    description: 'Master branching strategies, clean commit history, pull request reviews, conflict resolution, and automated CI checks.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809410/git-github-workflows.png',
    slug: 'git-github-ci-cd-workflows',
    price: 39.00, rating: 4.9, reviewCount: 170, featured: true,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 45m', sections: [
      { id: 's1', title: 'Branching, Commit Conventions & Merge Conflicts', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l1', title: 'Git Workflow Basics, Staging & Conventional Commits', duration: '14:30', isPreview: true },
        { id: 'l2', title: 'Feature Branching, Checkout, Switch & Stash', duration: '17:40', isPreview: true },
        { id: 'l3', title: 'Resolving Merge Conflicts & Rebasing Safely', duration: '17:50', isPreview: false },
      ]},
      { id: 's2', title: 'Pull Requests, Code Reviews & GitHub Actions', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Creating Clean Pull Requests & Effective Code Reviews', duration: '18:10', isPreview: false },
        { id: 'l5', title: 'Tidying Commit History & Release Tagging', duration: '16:20', isPreview: false },
        { id: 'l6', title: 'Automating Lint & Build Checks with GitHub Actions', duration: '20:30', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Rizky Ananda', role: 'Frontend Engineer', rating: 5, date: '2 weeks ago', comment: 'Branch, pull request, and conflict resolution all became much more confident after this.' },
      { id: 'r2', user: 'Dian Pertiwi', role: 'Software Dev', rating: 5, date: '1 month ago', comment: 'GitHub Actions automation is easy to follow even for beginners.' },
      { id: 'r3', user: 'Wahyu Setiawan', role: 'Developer', rating: 5, date: '2 months ago', comment: 'Mandatory for anyone starting team work with Git.' },
    ],
  },
  {
    title: 'Docker & Containerization for Web Developers',
    description: 'Package frontend, backend, and database services into reproducible containers using Dockerfiles and Docker Compose.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809406/docker-containerization.png',
    slug: 'docker-containerization-for-devs',
    price: 54.00, rating: 4.8, reviewCount: 115, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '2h 00m', sections: [
      { id: 's1', title: 'Images, Containers, Volumes & Dockerfiles', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l1', title: 'Containers vs. VMs & Essential Docker Commands', duration: '17:15', isPreview: true },
        { id: 'l2', title: 'Writing Efficient Dockerfiles & Multi-Stage Builds', duration: '22:30', isPreview: true },
        { id: 'l3', title: 'Managing Volumes, Port Mappings & Env Variables', duration: '20:15', isPreview: false },
      ]},
      { id: 's2', title: 'Multi-Service Apps with Docker Compose', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Writing docker-compose.yml for App & Database', duration: '21:40', isPreview: false },
        { id: 'l5', title: 'Container Networking & Service Healthchecks', duration: '19:20', isPreview: false },
        { id: 'l6', title: 'Debugging Container Logs & Local Dev Tips', duration: '19:00', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Aldi Nugroho', role: 'Backend Developer', rating: 5, date: '2 weeks ago', comment: 'Running app and database via Docker Compose finally makes sense.' },
      { id: 'r2', user: 'Citra Ayu', role: 'Full-Stack Dev', rating: 5, date: '1 month ago', comment: 'Multi-stage build and env/volume setup explained very clearly.' },
      { id: 'r3', user: 'Fikri Hakim', role: 'DevOps Enthusiast', rating: 4, date: '1 month ago', comment: 'Very helpful for standardizing environments across team computers.' },
    ],
  },
  {
    title: 'CI/CD Pipelines with GitHub Actions',
    description: 'Build automated testing, linting, building, and deployment pipelines using GitHub Actions for Node.js, Python, and containerized applications.',
    image: '/assets/images/courses/cicd-github-actions.png',
    slug: 'cicd-pipelines-github-actions',
    price: 54.00, rating: 4.8, reviewCount: 134, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 15m', sections: [
      { id: 's1', title: 'Workflows, Events & Jobs', lessonCount: 4, duration: '1h 15m', lessons: [
        { id: 'l1', title: 'GitHub Actions Architecture: Workflows, Jobs, and Steps', duration: '12:20', isPreview: true },
        { id: 'l2', title: 'Triggering Workflows on Push, PR, and Schedule', duration: '14:10', isPreview: true },
        { id: 'l3', title: 'Using Actions from the Marketplace', duration: '16:40', isPreview: false },
        { id: 'l4', title: 'Matrix Builds for Multi-Version Testing', duration: '13:50', isPreview: false },
      ]},
      { id: 's2', title: 'Deployment & Secrets Management', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Deploying to Vercel, Fly.io, and AWS with Actions', duration: '22:30', isPreview: false },
        { id: 'l6', title: 'Managing Secrets and Environment Variables Safely', duration: '18:10', isPreview: false },
        { id: 'l7', title: 'Caching Dependencies to Speed Up Pipelines', duration: '19:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Oliver Schmidt', role: 'DevOps Engineer', rating: 5, date: '2 weeks ago', comment: 'Matrix builds section saved us hours of CI debugging. Excellent practical depth.' },
      { id: 'r2', user: 'Yuki Kimura', role: 'Full-Stack Dev', rating: 5, date: '1 month ago', comment: 'Deployment to Vercel and Fly.io in one place is exactly what I needed.' },
      { id: 'r3', user: 'Sara Lindgren', role: 'Platform Engineer', rating: 4, date: '3 weeks ago', comment: 'Secrets management section is handled very responsibly. Good production mindset throughout.' },
    ],
  },
  {
    title: 'Linux Command Line Fundamentals',
    description: 'Navigate the filesystem, manage processes, write shell scripts, and configure servers confidently from the Linux terminal.',
    image: '/assets/images/courses/linux-command-line.png',
    slug: 'linux-command-line-fundamentals',
    price: 39.00, rating: 4.7, reviewCount: 189, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 10m', sections: [
      { id: 's1', title: 'Filesystem, Permissions & Process Management', lessonCount: 4, duration: '1h 15m', lessons: [
        { id: 'l1', title: 'Navigating the Filesystem: ls, cd, find, and locate', duration: '13:20', isPreview: true },
        { id: 'l2', title: 'File Permissions: chmod, chown, and umask', duration: '16:40', isPreview: true },
        { id: 'l3', title: 'Managing Processes: ps, top, kill, and systemd', duration: '19:00', isPreview: false },
        { id: 'l4', title: 'Package Management with apt, yum, and snap', duration: '14:00', isPreview: false },
      ]},
      { id: 's2', title: 'Shell Scripting & Network Tools', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l5', title: 'Writing Bash Scripts: Variables, Loops, and Conditions', duration: '20:10', isPreview: false },
        { id: 'l6', title: 'Networking Tools: curl, wget, ssh, and scp', duration: '17:30', isPreview: false },
        { id: 'l7', title: 'Log Files, grep, awk, and sed for Text Processing', duration: '17:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Ahmed Hassan', role: 'Backend Developer', rating: 5, date: '2 weeks ago', comment: 'The permissions section demystified something I had been confused about for years.' },
      { id: 'r2', user: 'Mei Lin', role: 'Data Engineer', rating: 5, date: '1 month ago', comment: 'awk and sed section is a gem. I process log files 10x faster now.' },
      { id: 'r3', user: 'Tom Brady', role: 'Junior Developer', rating: 4, date: '3 weeks ago', comment: 'Great starting point for anyone who has only used GUI tools before.' },
    ],
  },
  {
    title: 'Nginx: Reverse Proxy, SSL & Static Hosting',
    description: 'Configure Nginx as a reverse proxy for Node.js and Python apps, set up SSL with Let\'s Encrypt, and serve static assets efficiently.',
    image: '/assets/images/courses/nginx-reverse-proxy-ssl.png',
    slug: 'nginx-reverse-proxy-ssl-hosting',
    price: 44.00, rating: 4.7, reviewCount: 97, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 50m', sections: [
      { id: 's1', title: 'Nginx Configuration & Reverse Proxy', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Nginx Architecture: Workers, Processes, and Config Files', duration: '14:00', isPreview: true },
        { id: 'l2', title: 'Setting Up a Reverse Proxy for Node.js Apps', duration: '18:30', isPreview: true },
        { id: 'l3', title: 'Load Balancing Multiple Upstream Servers', duration: '22:30', isPreview: false },
      ]},
      { id: 's2', title: 'SSL, Static Files & Performance', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l4', title: 'Free SSL with Let\'s Encrypt and Certbot', duration: '19:40', isPreview: false },
        { id: 'l5', title: 'Serving Static Files, SPAs, and gzip Compression', duration: '17:20', isPreview: false },
        { id: 'l6', title: 'Security Headers: HSTS, X-Frame-Options, and CSP', duration: '17:00', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Ivan Petrov', role: 'Systems Administrator', rating: 5, date: '2 weeks ago', comment: 'The Let\'s Encrypt automation saved me hours of manual certificate renewal headaches.' },
      { id: 'r2', user: 'Amaka Obi', role: 'Backend Engineer', rating: 4, date: '1 month ago', comment: 'Security headers section is thorough and directly applicable to production servers.' },
      { id: 'r3', user: 'Erik Olsen', role: 'Full-Stack Dev', rating: 5, date: '3 weeks ago', comment: 'SPA routing with Nginx finally works perfectly after following this course.' },
    ],
  },
  {
    title: 'Cloud Deployment: AWS & Vercel for Developers',
    description: 'Deploy full-stack applications to production using AWS EC2, S3, RDS, and Vercel, with environment management and rollback strategies.',
    image: '/assets/images/courses/cloud-deployment-aws-vercel.png',
    slug: 'cloud-deployment-aws-vercel',
    price: 69.00, rating: 4.8, reviewCount: 156, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 25m', sections: [
      { id: 's1', title: 'AWS Core Services for Web Developers', lessonCount: 4, duration: '1h 20m', lessons: [
        { id: 'l1', title: 'AWS Account Setup, IAM Roles, and Security Best Practices', duration: '16:00', isPreview: true },
        { id: 'l2', title: 'EC2: Launching, Configuring, and Connecting to Instances', duration: '21:30', isPreview: true },
        { id: 'l3', title: 'S3 for Static Assets, Backups, and File Uploads', duration: '18:40', isPreview: false },
        { id: 'l4', title: 'RDS: Managed PostgreSQL Setup and Connection Pooling', duration: '24:10', isPreview: false },
      ]},
      { id: 's2', title: 'Vercel Deployment & Environment Management', lessonCount: 3, duration: '1h 05m', lessons: [
        { id: 'l5', title: 'Deploying Next.js and API Routes to Vercel', duration: '20:20', isPreview: false },
        { id: 'l6', title: 'Environment Variables, Preview Deployments, and Rollbacks', duration: '22:10', isPreview: false },
        { id: 'l7', title: 'Custom Domains, Edge Functions, and Monitoring', duration: '22:30', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Nathan Wright', role: 'Full-Stack Developer', rating: 5, date: '2 weeks ago', comment: 'The RDS connection pooling section is exactly what I needed before going to production.' },
      { id: 'r2', user: 'Priya Kapoor', role: 'Backend Engineer', rating: 5, date: '1 month ago', comment: 'Vercel preview deployments section changed how my team reviews PRs.' },
      { id: 'r3', user: 'Lucas Pereira', role: 'DevOps Enthusiast', rating: 4, date: '3 weeks ago', comment: 'Great balance between AWS depth and Vercel simplicity.' },
    ],
  },
  {
    title: 'Application Monitoring & Structured Logging',
    description: 'Instrument your Node.js and Python applications with structured logging, metrics, tracing, and alerting using open-source and cloud-native tools.',
    image: '/assets/images/courses/application-monitoring-logging.png',
    slug: 'application-monitoring-structured-logging',
    price: 59.00, rating: 4.6, reviewCount: 82, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '2h 00m', sections: [
      { id: 's1', title: 'Structured Logging & Error Tracking', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l1', title: 'Structured vs. Unstructured Logs: Why It Matters', duration: '11:20', isPreview: true },
        { id: 'l2', title: 'JSON Logging with Winston and Pino in Node.js', duration: '19:40', isPreview: true },
        { id: 'l3', title: 'Error Tracking with Sentry: Setup and Alert Rules', duration: '28:00', isPreview: false },
      ]},
      { id: 's2', title: 'Metrics, Tracing & Dashboards', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Prometheus Metrics: Counters, Gauges, and Histograms', duration: '22:10', isPreview: false },
        { id: 'l5', title: 'Grafana Dashboards for Application Health', duration: '20:30', isPreview: false },
        { id: 'l6', title: 'Distributed Tracing with OpenTelemetry', duration: '18:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Marco Vitale', role: 'Platform Engineer', rating: 5, date: '2 weeks ago', comment: 'The Pino logging setup is clean and immediately production-ready.' },
      { id: 'r2', user: 'Hana Novak', role: 'Backend Developer', rating: 4, date: '1 month ago', comment: 'Sentry integration is explained really well. Caught our first real production bug within days.' },
      { id: 'r3', user: 'James Kiptoo', role: 'SRE', rating: 5, date: '3 weeks ago', comment: 'OpenTelemetry section is the clearest introduction to distributed tracing I have found.' },
    ],
  },
  {
    title: 'Kubernetes Basics for Developers',
    description: 'Understand Kubernetes core concepts — Pods, Deployments, Services, ConfigMaps, and Ingress — and deploy a containerized app to a local and cloud cluster.',
    image: '/assets/images/courses/kubernetes-basics-developers.png',
    slug: 'kubernetes-basics-developers',
    price: 74.00, rating: 4.7, reviewCount: 93, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 30m', sections: [
      { id: 's1', title: 'Core Kubernetes Objects', lessonCount: 4, duration: '1h 20m', lessons: [
        { id: 'l1', title: 'Kubernetes Architecture: Control Plane and Nodes', duration: '15:00', isPreview: true },
        { id: 'l2', title: 'Pods, ReplicaSets, and Deployments', duration: '22:00', isPreview: true },
        { id: 'l3', title: 'Services: ClusterIP, NodePort, and LoadBalancer', duration: '19:30', isPreview: false },
        { id: 'l4', title: 'ConfigMaps, Secrets, and Environment Injection', duration: '23:30', isPreview: false },
      ]},
      { id: 's2', title: 'Ingress, Scaling & Production Basics', lessonCount: 3, duration: '1h 10m', lessons: [
        { id: 'l5', title: 'Ingress Controllers and Path-Based Routing', duration: '24:00', isPreview: false },
        { id: 'l6', title: 'Horizontal Pod Autoscaling and Resource Limits', duration: '22:10', isPreview: false },
        { id: 'l7', title: 'Deploying to GKE and Monitoring with kubectl', duration: '24:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Björn Larsson', role: 'Backend Engineer', rating: 5, date: '2 weeks ago', comment: 'The clearest Kubernetes intro I have found for developers rather than ops.' },
      { id: 'r2', user: 'Amina Traoré', role: 'Full-Stack Dev', rating: 4, date: '1 month ago', comment: 'ConfigMaps and Secrets section finally demystified how production apps should handle config.' },
      { id: 'r3', user: 'Ryo Hashimoto', role: 'Platform Engineer', rating: 5, date: '3 weeks ago', comment: 'Autoscaling and resource limits in production — rarely covered this clearly elsewhere.' },
    ],
  },
  {
    title: 'Infrastructure as Code with Terraform',
    description: 'Provision and manage cloud infrastructure on AWS and GCP using Terraform, covering modules, state management, remote backends, and CI/CD integration.',
    image: '/assets/images/courses/terraform-infrastructure-code.png',
    slug: 'infrastructure-as-code-terraform',
    price: 79.00, rating: 4.8, reviewCount: 101, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 35m', sections: [
      { id: 's1', title: 'Terraform Core Concepts', lessonCount: 4, duration: '1h 25m', lessons: [
        { id: 'l1', title: 'What Is IaC and Why Terraform', duration: '11:00', isPreview: true },
        { id: 'l2', title: 'Resources, Variables, Outputs, and Data Sources', duration: '22:30', isPreview: true },
        { id: 'l3', title: 'State Files, Remote Backends, and State Locking', duration: '24:00', isPreview: false },
        { id: 'l4', title: 'Modules: Reusable Infrastructure Components', duration: '28:30', isPreview: false },
      ]},
      { id: 's2', title: 'Real Infrastructure & CI/CD', lessonCount: 3, duration: '1h 10m', lessons: [
        { id: 'l5', title: 'Provisioning VPC, EC2, and RDS on AWS', duration: '26:00', isPreview: false },
        { id: 'l6', title: 'Managing Secrets with AWS Secrets Manager', duration: '20:10', isPreview: false },
        { id: 'l7', title: 'Running Terraform in CI/CD Pipelines Safely', duration: '24:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Elena Kozlov', role: 'Cloud Engineer', rating: 5, date: '2 weeks ago', comment: 'State locking and remote backends section is better than the official documentation.' },
      { id: 'r2', user: 'Chukwuemeka Obi', role: 'DevOps Engineer', rating: 5, date: '1 month ago', comment: 'Modules section completely changed how I structure IaC for teams.' },
      { id: 'r3', user: 'Maya Lindqvist', role: 'Platform Lead', rating: 4, date: '3 weeks ago', comment: 'The CI/CD integration section is what most IaC courses skip. Glad it\'s included here.' },
    ],
  },
  {
    title: 'Bash Scripting & Shell Automation',
    description: 'Write robust Bash scripts to automate repetitive tasks, process files, schedule jobs with cron, and build developer productivity tools.',
    image: '/assets/images/courses/bash-scripting-automation.png',
    slug: 'bash-scripting-shell-automation',
    price: 39.00, rating: 4.6, reviewCount: 143, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 55m', sections: [
      { id: 's1', title: 'Bash Fundamentals', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Variables, Quoting, and String Manipulation', duration: '17:30', isPreview: true },
        { id: 'l2', title: 'Conditionals, Loops, and Functions', duration: '21:40', isPreview: true },
        { id: 'l3', title: 'Reading Input, Argument Parsing, and Error Handling', duration: '15:50', isPreview: false },
      ]},
      { id: 's2', title: 'Real-World Automation', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'File Processing: find, xargs, and Batch Operations', duration: '21:00', isPreview: false },
        { id: 'l5', title: 'Cron Jobs and Scheduled Automation', duration: '18:20', isPreview: false },
        { id: 'l6', title: 'Building a Developer Toolbox Script from Scratch', duration: '20:40', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Tunde Adeyemi', role: 'DevOps Engineer', rating: 5, date: '2 weeks ago', comment: 'The xargs and batch file processing section automated two hours of my daily workflow.' },
      { id: 'r2', user: 'Hanna Eriksson', role: 'Data Engineer', rating: 4, date: '1 month ago', comment: 'Error handling in Bash is usually ignored — glad this course covers it properly.' },
      { id: 'r3', user: 'Jamal Issa', role: 'Systems Admin', rating: 5, date: '3 weeks ago', comment: 'The final toolbox project brought everything together perfectly.' },
    ],
  },
  {
    title: 'Web Performance Optimization & Technical SEO',
    description: 'Improve Core Web Vitals, bundle size, asset loading, and search crawlability for faster and more discoverable web apps.',
    image: 'https://res.cloudinary.com/d22swzjn/image/upload/v1795809439/web-performance-seo.png',
    slug: 'web-performance-seo-optimization',
    price: 45.00, rating: 4.7, reviewCount: 88, featured: false,
    curriculum: { totalSections: 2, totalLessons: 5, totalDuration: '1h 35m', sections: [
      { id: 's1', title: 'Measuring Performance, Assets, Fonts & Code Splitting', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'Reading Performance Metrics & Lighthouse Audits', duration: '17:30', isPreview: true },
        { id: 'l2', title: 'Optimizing Images, Font Loading & Layout Shift', duration: '19:20', isPreview: true },
        { id: 'l3', title: 'Lazy Loading, Code Splitting & Trimming Bundles', duration: '18:10', isPreview: false },
      ]},
      { id: 's2', title: 'Meta Tags, Structured Data & Indexing Basics', lessonCount: 2, duration: '0h 40m', lessons: [
        { id: 'l4', title: 'Title, Description, OpenGraph & Canonical URLs', duration: '20:15', isPreview: false },
        { id: 'l5', title: 'Robots, Sitemaps & Crawler Readiness', duration: '19:45', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Priyanka Sharma', role: 'Frontend Dev', rating: 5, date: '2 weeks ago', comment: 'Lighthouse score went from 62 to 94 following the steps in this course.' },
      { id: 'r2', user: 'Carlos Vega', role: 'SEO Specialist', rating: 4, date: '1 month ago', comment: 'Good balance of perf and SEO. The structured data section is unusually practical.' },
      { id: 'r3', user: 'Lena Müller', role: 'Web Developer', rating: 5, date: '3 weeks ago', comment: 'Bundle trimming section saved 40KB on our React app immediately.' },
    ],
  },
  {
    title: 'CDN, Caching Strategies & Edge Networks',
    description: 'Configure CDN distribution, cache invalidation, edge functions, and cache-control headers to serve global users with minimal latency.',
    image: '/assets/images/courses/cdn-caching-edge-networks.png',
    slug: 'cdn-caching-strategies-edge-networks',
    price: 49.00, rating: 4.6, reviewCount: 74, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 55m', sections: [
      { id: 's1', title: 'CDN Fundamentals & Cache-Control', lessonCount: 3, duration: '0h 55m', lessons: [
        { id: 'l1', title: 'How CDNs Work: PoPs, Edge Nodes, and Origin Servers', duration: '14:20', isPreview: true },
        { id: 'l2', title: 'Cache-Control Headers: max-age, s-maxage, stale-while-revalidate', duration: '19:40', isPreview: true },
        { id: 'l3', title: 'Setting Up CloudFront for Static and Dynamic Content', duration: '21:00', isPreview: false },
      ]},
      { id: 's2', title: 'Edge Functions & Cache Invalidation', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Cache Invalidation Strategies: Versioning vs. Purge', duration: '20:30', isPreview: false },
        { id: 'l5', title: 'Edge Functions with Cloudflare Workers', duration: '22:10', isPreview: false },
        { id: 'l6', title: 'Measuring Cache Hit Rates and Optimizing Coverage', duration: '17:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Elan Brightwater', role: 'Infrastructure Engineer', rating: 5, date: '2 weeks ago', comment: 'The stale-while-revalidate explanation is the clearest I have ever encountered.' },
      { id: 'r2', user: 'Amara Diallo', role: 'Backend Dev', rating: 4, date: '1 month ago', comment: 'Cache invalidation is usually hand-waved. This course treats it properly.' },
      { id: 'r3', user: 'Yuto Nakamura', role: 'Platform Engineer', rating: 5, date: '3 weeks ago', comment: 'Cloudflare Workers section opened up a new architecture approach for our team.' },
    ],
  },
  {
    title: 'Database Backup, Recovery & Migration',
    description: 'Implement reliable backup strategies, test recovery procedures, and execute zero-downtime database migrations for PostgreSQL in production.',
    image: '/assets/images/courses/database-backup-recovery-migration.png',
    slug: 'database-backup-recovery-migration',
    price: 59.00, rating: 4.7, reviewCount: 68, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '2h 00m', sections: [
      { id: 's1', title: 'Backup Strategies & Recovery Testing', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l1', title: 'Backup Types: Full, Incremental, and WAL Archiving', duration: '17:00', isPreview: true },
        { id: 'l2', title: 'Automating pg_dump and pg_basebackup', duration: '21:30', isPreview: true },
        { id: 'l3', title: 'Testing Recovery: Point-in-Time Restore', duration: '21:30', isPreview: false },
      ]},
      { id: 's2', title: 'Schema Migrations & Zero-Downtime Deployments', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l4', title: 'Safe Schema Changes: Adding Columns Without Downtime', duration: '22:00', isPreview: false },
        { id: 'l5', title: 'Dangerous Migrations: Renaming and Dropping Tables', duration: '19:40', isPreview: false },
        { id: 'l6', title: 'Running Migrations in CI/CD Pipelines', duration: '18:20', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Zoran Petrović', role: 'Database Administrator', rating: 5, date: '2 weeks ago', comment: 'The point-in-time restore section is exactly what every PostgreSQL team needs to practice regularly.' },
      { id: 'r2', user: 'Naomi Osei', role: 'Backend Engineer', rating: 5, date: '1 month ago', comment: 'Zero-downtime migrations section is production gold. Saved us from several scary deployments.' },
      { id: 'r3', user: 'Felix Gruber', role: 'DevOps Lead', rating: 4, date: '3 weeks ago', comment: 'The WAL archiving explanation is thorough and very clearly explained.' },
    ],
  },
  {
    title: 'Server Security Hardening & Firewall Rules',
    description: 'Secure Linux servers against common attacks by configuring firewalls, disabling unused services, managing SSH keys, and monitoring for intrusions.',
    image: '/assets/images/courses/server-security-hardening.png',
    slug: 'server-security-hardening-firewall',
    price: 64.00, rating: 4.8, reviewCount: 112, featured: false,
    curriculum: { totalSections: 2, totalLessons: 7, totalDuration: '2h 20m', sections: [
      { id: 's1', title: 'Hardening the Base Server', lessonCount: 4, duration: '1h 20m', lessons: [
        { id: 'l1', title: 'Server Hardening Checklist: What to Do First', duration: '14:00', isPreview: true },
        { id: 'l2', title: 'SSH Key-Based Authentication and Disabling Password Login', duration: '18:30', isPreview: true },
        { id: 'l3', title: 'UFW and iptables: Configuring Firewall Rules', duration: '22:00', isPreview: false },
        { id: 'l4', title: 'Disabling Unnecessary Services and Reducing Attack Surface', duration: '25:30', isPreview: false },
      ]},
      { id: 's2', title: 'Monitoring, Intrusion Detection & Updates', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l5', title: 'Fail2ban: Blocking Brute-Force Attempts', duration: '19:40', isPreview: false },
        { id: 'l6', title: 'Auditd and Log Analysis for Intrusion Detection', duration: '21:20', isPreview: false },
        { id: 'l7', title: 'Automated Security Updates and Patching Strategy', duration: '19:00', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Anders Björk', role: 'Security Engineer', rating: 5, date: '2 weeks ago', comment: 'The hardening checklist approach is exactly how production server setup should be taught.' },
      { id: 'r2', user: 'Funmi Adewale', role: 'Systems Administrator', rating: 5, date: '1 month ago', comment: 'Fail2ban setup section is thorough and the config examples are immediately usable.' },
      { id: 'r3', user: 'Nikolai Volkov', role: 'DevOps Engineer', rating: 4, date: '3 weeks ago', comment: 'Good coverage of both proactive hardening and reactive monitoring.' },
    ],
  },
  {
    title: 'Load Balancing & Horizontal Scaling',
    description: 'Scale web applications horizontally using load balancers, session management strategies, database read replicas, and auto-scaling groups.',
    image: '/assets/images/courses/load-balancing-horizontal-scaling.png',
    slug: 'load-balancing-horizontal-scaling',
    price: 69.00, rating: 4.7, reviewCount: 79, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '2h 05m', sections: [
      { id: 's1', title: 'Load Balancing Fundamentals', lessonCount: 3, duration: '1h 00m', lessons: [
        { id: 'l1', title: 'Load Balancing Algorithms: Round Robin, Least Connections, IP Hash', duration: '18:00', isPreview: true },
        { id: 'l2', title: 'Nginx and AWS ALB as Load Balancers', duration: '22:30', isPreview: true },
        { id: 'l3', title: 'Session Affinity and Stateless Application Design', duration: '19:30', isPreview: false },
      ]},
      { id: 's2', title: 'Scaling Strategies & Database Replication', lessonCount: 3, duration: '1h 05m', lessons: [
        { id: 'l4', title: 'Auto-Scaling Groups and Launch Templates on AWS', duration: '24:00', isPreview: false },
        { id: 'l5', title: 'PostgreSQL Read Replicas for Read Scalability', duration: '21:40', isPreview: false },
        { id: 'l6', title: 'Caching with Redis to Reduce Database Load', duration: '19:50', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'Piotr Wiśniewski', role: 'Infrastructure Lead', rating: 5, date: '2 weeks ago', comment: 'Session affinity section resolved a persistent bug we had with our load balancer setup.' },
      { id: 'r2', user: 'Adaeze Okonkwo', role: 'Backend Developer', rating: 4, date: '1 month ago', comment: 'Read replicas and Redis caching together made a huge difference to our query performance.' },
      { id: 'r3', user: 'Soren Christensen', role: 'Platform Engineer', rating: 5, date: '3 weeks ago', comment: 'Auto-scaling groups section is production-ready and very clearly explained.' },
    ],
  },
  {
    title: 'Developer Productivity: Terminal, Aliases & Tooling',
    description: 'Supercharge your development workflow with custom terminal setups, shell aliases, dotfiles management, and productivity tools that save hours each week.',
    image: '/assets/images/courses/developer-productivity-terminal.png',
    slug: 'developer-productivity-terminal-tooling',
    price: 29.00, rating: 4.8, reviewCount: 221, featured: false,
    curriculum: { totalSections: 2, totalLessons: 6, totalDuration: '1h 40m', sections: [
      { id: 's1', title: 'Terminal Setup & Shell Configuration', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l1', title: 'Zsh, Oh-My-Zsh, and a Useful Prompt Setup', duration: '16:20', isPreview: true },
        { id: 'l2', title: 'Aliases, Functions, and Shell Scripts for Daily Tasks', duration: '17:40', isPreview: true },
        { id: 'l3', title: 'Managing Dotfiles with Git and Stow', duration: '16:00', isPreview: false },
      ]},
      { id: 's2', title: 'Developer Tools & Workflow Automation', lessonCount: 3, duration: '0h 50m', lessons: [
        { id: 'l4', title: 'fzf, ripgrep, and bat for Faster Navigation and Search', duration: '17:30', isPreview: false },
        { id: 'l5', title: 'tmux: Persistent Sessions and Pane Layouts', duration: '16:40', isPreview: false },
        { id: 'l6', title: 'VS Code Productivity: Extensions, Snippets, and Keybindings', duration: '16:50', isPreview: false },
      ]},
    ]},
    reviews: [
      { id: 'r1', user: 'David Osei', role: 'Full-Stack Developer', rating: 5, date: '2 weeks ago', comment: 'The fzf and ripgrep section alone saves me 20 minutes every day.' },
      { id: 'r2', user: 'Hana Watanabe', role: 'Frontend Engineer', rating: 5, date: '1 month ago', comment: 'tmux persistent sessions changed how I structure my work during long debugging sessions.' },
      { id: 'r3', user: 'Ivan Kolarov', role: 'Backend Dev', rating: 4, date: '3 weeks ago', comment: 'The dotfiles with Stow setup is clean and something I wish I had learned years earlier.' },
    ],
  },
];
