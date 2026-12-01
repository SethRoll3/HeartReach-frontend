"use strict"

// Performance Testing Plan for HeartReach

const performanceTestingPlan = {
  // Performance Metrics Testing
  performanceMetricsTesting: {
    description: 'Test key performance metrics',
    metrics: [
      {
        name: 'First Contentful Paint (FCP)',
        target: '<1.8s',
        description: 'Time for first content to be rendered'
      },
      {
        name: 'Largest Contentful Paint (LCP)',
        target: '<2.5s',
        description: 'Time for largest content element to be rendered'
      },
      {
        name: 'Cumulative Layout Shift (CLS)',
        target: '<0.1',
        description: 'Visual stability metric'
      },
      {
        name: 'First Input Delay (FID)',
        target: '<100ms',
        description: 'Time to first input response'
      },
      {
        name: 'Time to Interactive (TTI)',
        target: '<3.8s',
        description: 'Time for page to become fully interactive'
      },
      {
        name: 'Total Blocking Time (TBT)',
        target: '<300ms',
        description: 'Total time spent blocking the main thread'
      }
    ],
    tools: [
      'Lighthouse',
      'Web Vitals',
      'Chrome DevTools Performance panel',
      'Google PageSpeed Insights',
      'WebPageTest'
    ],
    frequency: 'weekly'
  },

  // Load Testing
  loadTesting: {
    description: 'Test application under load',
    scenarios: [
      {
        name: 'Concurrent User Load Test',
        users: 100,
        duration: '5 minutes',
        description: 'Test with 100 concurrent users'
      },
      {
        name: 'API Load Test',
        requests: 1000,
        duration: '2 minutes',
        description: 'Test API endpoints under load'
      },
      {
        name: 'Database Load Test',
        connections: 50,
        duration: '5 minutes',
        description: 'Test database performance under load'
      }
    ],
    tools: [
      'k6',
      'JMeter',
      'Artillery',
      'Locust'
    ]
  },

  // Stress Testing
  stressTesting: {
    description: 'Test application under extreme conditions',
    scenarios: [
      {
        name: 'High Traffic Stress Test',
        users: 500,
        duration: '10 minutes',
        description: 'Test with 500 concurrent users'
      },
      {
        name: 'Database Stress Test',
        connections: 200,
        duration: '10 minutes',
        description: 'Test database with 200 concurrent connections'
      },
      {
        name: 'Memory Stress Test',
        duration: '30 minutes',
        description: 'Test memory usage over extended period'
      }
    ],
    tools: [
      'Gatling',
      'BlazeMeter',
      'k6'
    ]
  },

  // Optimization Testing
  optimizationTesting: {
    description: 'Test optimization improvements',
    scenarios: [
      {
        name: 'Bundle Size Testing',
        description: 'Test bundle size and loading performance'
      },
      {
        name: 'Caching Strategy Testing',
        description: 'Test different caching strategies'
      },
      {
        name: 'Image Optimization Testing',
        description: 'Test image loading and optimization'
      },
      {
        name: 'Code Splitting Testing',
        description: 'Test code splitting performance'
      }
    ],
    tools: [
      'Webpack Bundle Analyzer',
      'Chrome DevTools Network panel',
      'Lighthouse CI'
    ]
  }
};

// Performance Monitoring
const performanceMonitoring = {
  realUserMetrics: {
    description: 'Monitor real user performance metrics',
    metrics: [
      'Page Load Time',
      'First Contentful Paint',
      'Largest Contentful Paint',
      'Cumulative Layout Shift',
      'First Input Delay',
      'Time to Interactive'
    ],
    tools: [
      'Google Analytics',
      'Web Vitals JavaScript library',
      'Performance Observer API'
    ],
    collection: 'continuous'
  },

  syntheticMonitoring: {
    description: 'Synthetic monitoring of application performance',
    tools: [
      'New Relic',
      'Datadog',
      'AppDynamics',
      'Pingdom'
    ],
    frequency: 'hourly'
  }
};

// Performance Alerts
const performanceAlerts = {
  thresholds: {
    'pageLoadTime': 5000, // 5 seconds
    'firstContentfulPaint': 2000, // 2 seconds
    'largestContentfulPaint': 3000, // 3 seconds
    'cumulativeLayoutShift': 0.25, // 0.25
    'firstInputDelay': 300, // 300ms
    'timeToInteractive': 5000 // 5 seconds
  },
  alertChannels: [
    'email',
    'slack',
    'pagerduty',
    'webhook'
  ]
};

module.exports = {
  performanceTestingPlan,
  performanceMonitoring,
  performanceAlerts
};