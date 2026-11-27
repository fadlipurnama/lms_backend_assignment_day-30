// Auto-converted from openapi.yaml — edit di sini jika perlu update spec
const spec = {
  openapi: '3.0.3',
  info: {
    title: 'LMS Backend API',
    version: '1.0.0',
    description:
      'Backend API for LMS — Express + Better Auth + Neon PostgreSQL.\n\n**Auth:** Better Auth session cookie (set automatically on login).\nAll protected endpoints require a valid session.',
  },
  servers: [
    { url: 'http://localhost:3000', description: 'Local development' },
  ],
  tags: [
    { name: 'Health' },
    { name: 'Auth' },
    { name: 'Profile' },
    { name: 'Admin / Users' },
    { name: 'Categories' },
    { name: 'Courses' },
    { name: 'Benefits' },
    { name: 'Wishlist' },
    { name: 'Orders' },
  ],
  paths: {
    '/api/health': {
      get: {
        tags: ['Health'],
        summary: 'Health check',
        responses: {
          '200': {
            description: 'OK',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                    timestamp: { type: 'string', format: 'date-time' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/api/auth/sign-up/email': {
      post: {
        tags: ['Auth'],
        summary: 'Register with email and password',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password', 'name'],
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string', minLength: 8 },
                  name: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'User created' },
          '422': { description: 'Validation error or email already in use' },
        },
      },
    },
    '/api/auth/sign-in/email': {
      post: {
        tags: ['Auth'],
        summary: 'Login with email and password',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', format: 'email' },
                  password: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Session created, cookie set' },
          '401': { description: 'Invalid credentials' },
        },
      },
    },
    '/api/auth/sign-out': {
      post: {
        tags: ['Auth'],
        summary: 'Logout — clears session cookie',
        responses: { '200': { description: 'Logged out' } },
      },
    },
    '/api/auth/get-session': {
      get: {
        tags: ['Auth'],
        summary: 'Get current session (Better Auth native endpoint)',
        responses: {
          '200': { description: 'Session data' },
          '401': { description: 'No active session' },
        },
      },
    },
    '/api/me': {
      get: {
        tags: ['Profile'],
        summary: 'Get current user + profile',
        security: [{ cookieAuth: [] }],
        responses: {
          '200': {
            description: 'User with profile',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/UserWithProfile' },
              },
            },
          },
          '401': { description: 'Unauthorized' },
        },
      },
    },
    '/api/profile': {
      patch: {
        tags: ['Profile'],
        summary: 'Update own profile',
        security: [{ cookieAuth: [] }],
        requestBody: {
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UpdateProfile' },
            },
          },
        },
        responses: {
          '200': { description: 'Updated profile' },
          '401': { description: 'Unauthorized' },
          '422': { description: 'Validation error' },
        },
      },
    },
    '/api/admin/users': {
      get: {
        tags: ['Admin / Users'],
        summary: 'List all users (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'query', name: 'page', schema: { type: 'integer', default: 1 } },
          { in: 'query', name: 'limit', schema: { type: 'integer', default: 20 } },
        ],
        responses: {
          '200': { description: 'Paginated user list' },
          '401': { description: 'Unauthorized' },
          '403': { description: 'Forbidden' },
        },
      },
      post: {
        tags: ['Admin / Users'],
        summary: 'Create user (admin only)',
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateUser' },
            },
          },
        },
        responses: {
          '201': { description: 'Created user' },
          '409': { description: 'Email already in use' },
        },
      },
    },
    '/api/admin/users/{id}': {
      patch: {
        tags: ['Admin / Users'],
        summary: 'Update user profile / role (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'string' } },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UpdateUser' },
            },
          },
        },
        responses: {
          '200': { description: 'Updated profile' },
          '400': { description: 'Cannot change own role or remove last admin' },
          '404': { description: 'User not found' },
        },
      },
      delete: {
        tags: ['Admin / Users'],
        summary: 'Delete user (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'string' } },
        ],
        responses: {
          '204': { description: 'Deleted' },
          '400': { description: 'Cannot delete self or last admin' },
          '404': { description: 'User not found' },
        },
      },
    },
    '/api/categories': {
      get: {
        tags: ['Categories'],
        summary: 'List all categories (public)',
        responses: {
          '200': {
            description: 'List of categories',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/Category' } },
              },
            },
          },
        },
      },
      post: {
        tags: ['Categories'],
        summary: 'Create category (admin only)',
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateCategory' },
            },
          },
        },
        responses: {
          '201': { description: 'Created' },
          '409': { description: 'Name or slug already exists' },
        },
      },
    },
    '/api/categories/{id}': {
      get: {
        tags: ['Categories'],
        summary: 'Get category by id (public)',
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          '200': { description: 'Category' },
          '404': { description: 'Not found' },
        },
      },
      patch: {
        tags: ['Categories'],
        summary: 'Update category (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateCategory' },
            },
          },
        },
        responses: {
          '200': { description: 'Updated' },
          '404': { description: 'Not found' },
        },
      },
      delete: {
        tags: ['Categories'],
        summary: 'Delete category (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          '204': { description: 'Deleted' },
          '409': { description: 'Category in use' },
        },
      },
    },
    '/api/courses': {
      get: {
        tags: ['Courses'],
        summary: 'List courses with filters (public)',
        parameters: [
          { in: 'query', name: 'page', schema: { type: 'integer', default: 1 } },
          { in: 'query', name: 'limit', schema: { type: 'integer', default: 20 } },
          { in: 'query', name: 'search', schema: { type: 'string' }, description: 'Search in title and description' },
          { in: 'query', name: 'category_id', schema: { type: 'integer' } },
          { in: 'query', name: 'category', schema: { type: 'string' }, description: 'Filter by category name (partial match)' },
          { in: 'query', name: 'featured', schema: { type: 'string', enum: ['true', 'false'] } },
          { in: 'query', name: 'min_price', schema: { type: 'number' } },
          { in: 'query', name: 'max_price', schema: { type: 'number' } },
          {
            in: 'query',
            name: 'sort',
            schema: { type: 'string', enum: ['price_asc', 'price_desc', 'rating_desc', 'newest', 'title_asc'], default: 'newest' },
          },
        ],
        responses: {
          '200': {
            description: 'Paginated course list',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/PaginatedCourses' },
              },
            },
          },
        },
      },
      post: {
        tags: ['Courses'],
        summary: 'Create course (admin only)',
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateCourse' },
            },
          },
        },
        responses: {
          '201': { description: 'Created' },
          '409': { description: 'Slug already exists' },
        },
      },
    },
    '/api/courses/{slug}': {
      get: {
        tags: ['Courses'],
        summary: 'Get course by slug (public)',
        parameters: [
          { in: 'path', name: 'slug', required: true, schema: { type: 'string' } },
        ],
        responses: {
          '200': { description: 'Course detail' },
          '404': { description: 'Not found' },
        },
      },
    },
    '/api/courses/{id}': {
      patch: {
        tags: ['Courses'],
        summary: 'Update course by id (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateCourse' },
            },
          },
        },
        responses: {
          '200': { description: 'Updated' },
          '404': { description: 'Not found' },
        },
      },
      delete: {
        tags: ['Courses'],
        summary: 'Delete course (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          '204': { description: 'Deleted' },
          '404': { description: 'Not found' },
        },
      },
    },
    '/api/benefits': {
      get: {
        tags: ['Benefits'],
        summary: 'List all benefits (public)',
        responses: {
          '200': {
            description: 'Benefits list',
            content: {
              'application/json': {
                schema: { type: 'array', items: { $ref: '#/components/schemas/Benefit' } },
              },
            },
          },
        },
      },
      post: {
        tags: ['Benefits'],
        summary: 'Create benefit (admin only)',
        security: [{ cookieAuth: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Benefit' },
            },
          },
        },
        responses: { '201': { description: 'Created' } },
      },
    },
    '/api/benefits/{id}': {
      get: {
        tags: ['Benefits'],
        summary: 'Get benefit by id (public)',
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          '200': { description: 'Benefit' },
          '404': { description: 'Not found' },
        },
      },
      patch: {
        tags: ['Benefits'],
        summary: 'Update benefit (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Benefit' },
            },
          },
        },
        responses: {
          '200': { description: 'Updated' },
          '404': { description: 'Not found' },
        },
      },
      delete: {
        tags: ['Benefits'],
        summary: 'Delete benefit (admin only)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'id', required: true, schema: { type: 'integer' } },
        ],
        responses: { '204': { description: 'Deleted' } },
      },
    },
    '/api/wishlist': {
      get: {
        tags: ['Wishlist'],
        summary: "Get user's wishlist",
        security: [{ cookieAuth: [] }],
        responses: {
          '200': { description: 'Wishlist items' },
          '401': { description: 'Unauthorized' },
        },
      },
    },
    '/api/wishlist/{courseId}': {
      post: {
        tags: ['Wishlist'],
        summary: 'Add course to wishlist',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'courseId', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          '201': { description: 'Added' },
          '404': { description: 'Course not found' },
          '409': { description: 'Already in wishlist' },
        },
      },
      delete: {
        tags: ['Wishlist'],
        summary: 'Remove course from wishlist',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'courseId', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          '204': { description: 'Removed' },
          '404': { description: 'Not in wishlist' },
        },
      },
    },
    '/api/orders': {
      get: {
        tags: ['Orders'],
        summary: "Get user's purchase history",
        security: [{ cookieAuth: [] }],
        responses: { '200': { description: 'Orders list' } },
      },
    },
    '/api/orders/{courseId}': {
      post: {
        tags: ['Orders'],
        summary: 'Purchase / enroll in a course (simulated)',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'courseId', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          '201': { description: 'Enrolled' },
          '404': { description: 'Course not found' },
          '409': { description: 'Already enrolled' },
        },
      },
    },
    '/api/orders/check/{courseId}': {
      get: {
        tags: ['Orders'],
        summary: 'Check if enrolled in a course',
        security: [{ cookieAuth: [] }],
        parameters: [
          { in: 'path', name: 'courseId', required: true, schema: { type: 'integer' } },
        ],
        responses: {
          '200': {
            description: 'Enrollment status',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: { enrolled: { type: 'boolean' } },
                },
              },
            },
          },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      cookieAuth: {
        type: 'apiKey',
        in: 'cookie',
        name: 'better-auth.session_token',
      },
    },
    schemas: {
      Category: {
        type: 'object',
        properties: {
          id: { type: 'integer' },
          name: { type: 'string' },
          slug: { type: 'string' },
          description: { type: 'string', nullable: true },
          created_at: { type: 'string', format: 'date-time' },
        },
      },
      CreateCategory: {
        type: 'object',
        required: ['name', 'slug'],
        properties: {
          name: { type: 'string' },
          slug: { type: 'string', pattern: '^[a-z0-9-]+$' },
          description: { type: 'string' },
        },
      },
      Benefit: {
        type: 'object',
        required: ['icon', 'title', 'description'],
        properties: {
          id: { type: 'integer' },
          icon: { type: 'string' },
          title: { type: 'string' },
          description: { type: 'string' },
        },
      },
      CreateCourse: {
        type: 'object',
        required: ['title', 'slug'],
        properties: {
          title: { type: 'string' },
          description: { type: 'string' },
          image: { type: 'string' },
          slug: { type: 'string' },
          price: { type: 'number', default: 0 },
          rating: { type: 'number', minimum: 0, maximum: 5 },
          review_count: { type: 'integer' },
          featured: { type: 'boolean' },
          curriculum: { type: 'object' },
          reviews: { type: 'array', items: { type: 'object' } },
          category_id: { type: 'integer', nullable: true },
        },
      },
      PaginatedCourses: {
        type: 'object',
        properties: {
          data: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: { type: 'integer' },
                title: { type: 'string' },
                slug: { type: 'string' },
                price: { type: 'number' },
                rating: { type: 'number' },
                review_count: { type: 'integer' },
                featured: { type: 'boolean' },
                category_name: { type: 'string', nullable: true },
              },
            },
          },
          meta: {
            type: 'object',
            properties: {
              total: { type: 'integer' },
              page: { type: 'integer' },
              limit: { type: 'integer' },
              pages: { type: 'integer' },
            },
          },
        },
      },
      UserWithProfile: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          email: { type: 'string' },
          profile: {
            type: 'object',
            nullable: true,
            properties: {
              id: { type: 'integer' },
              full_name: { type: 'string' },
              avatar_url: { type: 'string' },
              bio: { type: 'string', nullable: true },
              job_title: { type: 'string', nullable: true },
              role: { type: 'string', enum: ['user', 'admin'] },
              created_at: { type: 'string', format: 'date-time' },
            },
          },
        },
      },
      UpdateProfile: {
        type: 'object',
        properties: {
          full_name: { type: 'string' },
          avatar_url: { type: 'string' },
          bio: { type: 'string' },
          job_title: { type: 'string' },
        },
      },
      CreateUser: {
        type: 'object',
        required: ['email', 'password', 'full_name'],
        properties: {
          email: { type: 'string', format: 'email' },
          password: { type: 'string', minLength: 8 },
          full_name: { type: 'string' },
          role: { type: 'string', enum: ['user', 'admin'], default: 'user' },
        },
      },
      UpdateUser: {
        type: 'object',
        properties: {
          full_name: { type: 'string' },
          avatar_url: { type: 'string' },
          bio: { type: 'string' },
          job_title: { type: 'string' },
          role: { type: 'string', enum: ['user', 'admin'] },
        },
      },
    },
  },
};

export default spec;
