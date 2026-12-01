"use strict"

// Deployment Setup and Configuration Plan for HeartReach

const deploymentPlan = {
  // Environment Configuration
  environmentConfiguration: {
    description: 'Configure application for different environments',
    environments: [
      {
        name: 'Development',
        description: 'Local development environment',
        configuration: {
          nodeEnv: 'development',
          database: 'mongodb://localhost:27017/heartreach-dev',
          port: 2690,
          logging: 'debug'
        }
      },
      {
        name: 'Staging',
        description: 'Staging environment for testing',
        configuration: {
          nodeEnv: 'staging',
          database: 'mongodb://localhost:27017/heartreach-staging',
          port: 2691,
          logging: 'info'
        }
      },
      {
        name: 'Production',
        description: 'Production environment',
        configuration: {
          nodeEnv: 'production',
          database: process.env.MONGODB_URI,
          port: process.env.PORT || 2692,
          logging: 'error'
        }
      }
    ],
    files: [
      '.env.example',
      '.env.development',
      '.env.staging',
      '.env.production'
    ]
  },

  // Docker Setup
  dockerSetup: {
    description: 'Set up Docker containers for deployment',
    services: [
      {
        name: 'backend',
        description: 'HeartReach backend application',
        dockerfile: 'Dockerfile',
        ports: ['2690:2690'],
        environment: [
          'NODE_ENV=production',
          'PORT=2690',
          'MONGODB_URI=mongodb://mongodb:27017/heartreach'
        ],
        volumes: [
          './logs:/app/logs',
          './uploads:/app/uploads'
        ]
      },
      {
        name: 'frontend',
        description: 'HeartReach frontend application',
        dockerfile: 'Dockerfile',
        ports: ['3000:3000'],
        environment: [
          'NODE_ENV=production',
          'PORT=3000',
          'REACT_APP_URL=https://heartreach.com'
        ]
      },
      {
        name: 'mongodb',
        description: 'MongoDB database',
        dockerfile: 'Dockerfile',
        ports: ['27017:27017'],
        volumes: [
          './mongodb-data:/data/db'
        ]
      },
      {
        name: 'nginx',
        description: 'Reverse proxy and load balancer',
        dockerfile: 'Dockerfile',
        ports: ['80:80', '443:443'],
        volumes: [
          './nginx-conf:/etc/nginx/conf.d',
          './ssl:/etc/nginx/ssl'
        ]
      }
    ]
  },

  // CI/CD Pipeline
  cicdPipeline: {
    description: 'Set up continuous integration and deployment pipeline',
    stages: [
      {
        name: 'Build',
        description: 'Build and test application',
        steps: [
          'Checkout code',
          'Install dependencies',
          'Run linting',
          'Run tests',
          'Build application',
          'Build Docker images'
        ]
      },
      {
        name: 'Test',
        description: 'Run tests and quality checks',
        steps: [
          'Run unit tests',
          'Run integration tests',
          'Run end-to-end tests',
          'Run security tests',
          'Run performance tests'
        ]
      },
      {
        name: 'Staging',
        description: 'Deploy to staging environment',
        steps: [
          'Deploy to staging',
          'Run integration tests',
          'Run end-to-end tests',
          'Perform smoke tests'
        ]
      },
      {
        name: 'Production',
        description: 'Deploy to production',
        steps: [
          'Deploy to production',
          'Run final tests',
          'Monitor application health',
          'Rollback if necessary'
        ]
      }
    ],
    tools: [
      'GitHub Actions',
      'Docker Hub',
      'AWS ECS',
      'Kubernetes'
    ]
  },

  // Monitoring Setup
  monitoringSetup: {
    description: 'Set up monitoring and observability',
    tools: [
      {
        name: 'Application Monitoring',
        description: 'Monitor application performance',
        tools: [
          'New Relic',
          'Datadog',
          'AppDynamics',
          'Prometheus'
        ]
      },
      {
        name: 'Infrastructure Monitoring',
        description: 'Monitor infrastructure components',
        tools: [
          'Grafana',
          'InfluxDB',
          'Nagios',
          'Zabbix'
        ]
      },
      {
        name: 'Log Monitoring',
        description: 'Monitor application logs',
        tools: [
          'ELK Stack',
          'Splunk',
          'Graylog',
          'Loggly'
        ]
      },
      {
        name: 'Alerting',
        description: 'Set up alerting and notifications',
        tools: [
          'PagerDuty',
          'Opsgenie',
          'Slack',
          'Email'
        ]
      }
    ]
  },

  // Backup and Recovery
  backupAndRecovery: {
    description: 'Set up backup and disaster recovery',
    strategies: [
      {
        name: 'Database Backup',
        description: 'Backup database regularly',
        frequency: 'daily',
        retention: '30 days'
      },
      {
        name: 'Application Backup',
        description: 'Backup application configuration',
        frequency: 'weekly',
        retention: '90 days'
      },
      {
        name: 'Disaster Recovery',
        description: 'Test disaster recovery procedures',
        frequency: 'quarterly',
        procedures: [
          'Restore database from backup',
          'Restore application from backup',
          'Test failover procedures'
        ]
      }
    ]
  }
};

// Deployment Commands
const deploymentCommands = {
  development: {
    build: 'docker-compose -f docker-compose.dev.yml up --build',
    test: 'npm test',
    lint: 'npm run lint',
    start: 'docker-compose -f docker-compose.dev.yml up'
  },
  staging: {
    build: 'docker-compose -f docker-compose.staging.yml up --build',
    test: 'npm test',
    lint: 'npm run lint',
    start: 'docker-compose -f docker-compose.staging.yml up'
  },
  production: {
    build: 'docker-compose -f docker-compose.prod.yml up --build',
    test: 'npm test',
    lint: 'npm run lint',
    start: 'docker-compose -f docker-compose.prod.yml up'
  }
};

module.exports = {
  deploymentPlan,
  deploymentCommands
};