"use strict"

// Documentation Plan for HeartReach

const documentationPlan = {
  // User Documentation
  userDocumentation: {
    description: 'Create user-facing documentation',
    documents: [
      {
        name: 'User Guide',
        content: 'Comprehensive guide for end users',
        format: 'markdown',
        audience: 'all users',
        priority: 'high'
      },
      {
        name: 'Getting Started',
        content: 'Quick start guide for new users',
        format: 'markdown',
        audience: 'new users',
        priority: 'high'
      },
      {
        name: 'Feature Guide',
        content: 'Detailed guide for all features',
        format: 'markdown',
        audience: 'intermediate users',
        priority: 'medium'
      },
      {
        name: 'FAQ',
        content: 'Frequently asked questions',
        format: 'markdown',
        audience: 'all users',
        priority: 'medium'
      },
      {
        name: 'Tutorials',
        content: 'Step-by-step tutorials',
        format: 'video/markdown',
        audience: 'all users',
        priority: 'medium'
      }
    ],
    estimatedTime: '2 weeks'
  },

  // Developer Documentation
  developerDocumentation: {
    description: 'Create developer-facing documentation',
    documents: [
      {
        name: 'API Documentation',
        content: 'Complete API reference',
        format: 'OpenAPI/Swagger',
        audience: 'developers',
        priority: 'high'
      },
      {
        name: 'Development Setup',
        content: 'Setup and development guide',
        format: 'markdown',
        audience: 'developers',
        priority: 'high'
      },
      {
        name: 'Code Standards',
        content: 'Code style and conventions',
        format: 'markdown',
        audience: 'developers',
        priority: 'medium'
      },
      {
        name: 'Testing Guide',
        content: 'Testing strategies and practices',
        format: 'markdown',
        audience: 'developers',
        priority: 'medium'
      },
      {
        name: 'Deployment Guide',
        content: 'Deployment and operations guide',
        format: 'markdown',
        audience: 'devops',
        priority: 'medium'
      }
    ],
    estimatedTime: '2 weeks'
  },

  // Architecture Documentation
  architectureDocumentation: {
    description: 'Document system architecture',
    documents: [
      {
        name: 'System Architecture',
        content: 'High-level system architecture',
        format: 'diagrams/markdown',
        audience: 'all stakeholders',
        priority: 'high'
      },
      {
        name: 'Data Flow',
        content: 'Data flow diagrams and explanations',
        format: 'diagrams/markdown',
        audience: 'developers',
        priority: 'medium'
      },
      {
        name: 'Component Documentation',
        content: 'Individual component documentation',
        format: 'markdown',
        audience: 'developers',
        priority: 'medium'
      }
    ],
    estimatedTime: '1 week'
  }
};

// Documentation Structure
const documentationStructure = {
  mainDocumentation: {
    home: 'README.md',
    setup: 'SETUP.md',
    contributing: 'CONTRIBUTING.md',
    codeOfConduct: 'CODE_OF_CONDUCT.md'
  },

  apiDocumentation: {
    reference: 'API_REFERENCE.md',
    authentication: 'AUTHENTICATION.md',
    errors: 'ERRORS.md',
    webhooks: 'WEBHOOKS.md'
  },

  userDocumentation: {
    guide: 'USER_GUIDE.md',
    tutorials: 'TUTORIALS.md',
    faq: 'FAQ.md',
    features: 'FEATURES.md'
  },

  developerDocumentation: {
    setup: 'DEVELOPMENT_SETUP.md',
    testing: 'TESTING.md',
    deployment: 'DEPLOYMENT.md',
    architecture: 'ARCHITECTURE.md'
  }
};

module.exports = {
  documentationPlan,
  documentationStructure
};