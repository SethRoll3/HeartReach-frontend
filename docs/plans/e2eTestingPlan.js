"use strict"

// End-to-End Testing Plan for HeartReach

const e2eTestingPlan = {
  // User Journey Testing
  userJourneyTesting: {
    description: 'Test complete user journeys through the application',
    scenarios: [
      {
        name: 'New User Registration and Volunteer Registration',
        steps: [
          'Visit homepage',
          'Click sign-up button',
          'Fill registration form',
          'Verify email',
          'Create volunteer profile',
          'Register for volunteer opportunity',
          'Confirm registration'
        ],
        priority: 'high',
        estimatedTime: '1 week'
      },
      {
        name: 'Organization Registration and Management',
        steps: [
          'Sign in as admin',
          'Navigate to organization registration',
          'Fill organization details',
          'Submit registration',
          'Manage organization profile',
          'Create volunteer opportunities'
        ],
        priority: 'high',
        estimatedTime: '1 week'
      },
      {
        name: 'Volunteer Application Journey',
        steps: [
          'Browse volunteer opportunities',
          'Apply for opportunity',
          'Complete application',
          'Track application status',
          'Receive confirmation'
        ],
        priority: 'medium',
        estimatedTime: '3 days'
      }
    ]
  },

  // API Integration Testing
  apiIntegrationTesting: {
    description: 'Test API integration between frontend and backend',
    scenarios: [
      {
        name: 'Authentication API Testing',
        endpoints: [
          '/auth/login',
          '/auth/register',
          '/auth/logout',
          '/auth/refresh-token'
        ],
        priority: 'high',
        estimatedTime: '1 week'
      },
      {
        name: 'Organization API Testing',
        endpoints: [
          '/org/request',
          '/org/get',
          '/org/update/:id',
          '/org/delete/:id'
        ],
        priority: 'high',
        estimatedTime: '1 week'
      },
      {
        name: 'Volunteer API Testing',
        endpoints: [
          '/volu/registerV',
          '/volu/listarVolunteering',
          '/volu/UpdateV/:id',
          '/volu/assignVolunteering'
        ],
        priority: 'high',
        estimatedTime: '1 week'
      }
    ]
  },

  // Cross-Component Testing
  crossComponentTesting: {
    description: 'Test interactions between different components',
    scenarios: [
      {
        name: 'Home Page Component Integration',
        components: [
          'NavBar',
          'HomePage',
          'MapComponent',
          'Footer'
        ],
        priority: 'medium',
        estimatedTime: '3 days'
      },
      {
        name: 'Authentication Flow Testing',
        components: [
          'AuthPage',
          'Login',
          'Register'
        ],
        priority: 'high',
        estimatedTime: '1 week'
      },
      {
        name: 'Volunteer Registration Flow Testing',
        components: [
          'VolunteerRegistrationForm',
          'LocationPicker',
          'VolunteerTypes'
        ],
        priority: 'high',
        estimatedTime: '1 week'
      }
    ]
  }
};

// Testing Tools and Frameworks
const testingTools = {
  frontend: [
    'Cypress',
    'Jest',
    'React Testing Library',
    'Testing Library DOM Testing',
    'Playwright'
  ],
  backend: [
    'Jest',
    'Supertest',
    'Mochajs',
    'Chai',
    'Sinon'
  ],
  integration: [
    'Cypress',
    'Pact',
    'Postman',
    'Insomnia'
  ],
  performance: [
    'Lighthouse',
    'WebPageTest',
    'Chrome DevTools',
    'Performance Observer'
  ],
  accessibility: [
    'axe-core',
    'WAVE',
    'Screen Reader Testing',
    'Color Contrast Analyzer'
  ]
};

// Test Coverage Targets
const testCoverageTargets = {
  backend: {
    unit: '>80%',
    integration: '>70%',
    e2e: '>60%'
  },
  frontend: {
    unit: '>70%',
    integration: '>60%',
    e2e: '>50%'
  },
  overall: {
    total: '>65%',
    criticalPaths: '>80%'
  }
};

module.exports = {
  e2eTestingPlan,
  testingTools,
  testCoverageTargets
};