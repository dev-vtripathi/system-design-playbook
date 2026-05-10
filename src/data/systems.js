export const systems = [
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    difficulty: 'beginner',
    category: 'backend',
    description: 'Design a service like bit.ly to create short, memorable URLs that redirect to long URLs.',
    readingTime: '15 min',
    tags: ['Database', 'Cache', 'API Design'],
    icon: '🔗',
    color: 'blue',
    featured: true,
    content: {
      problemStatement: 'Design a URL shortening service that takes a long URL and converts it to a short, unique URL. When users visit the short URL, they should be redirected to the original long URL.',
      functionalRequirements: [
        'Shorten long URLs to 6-8 character codes',
        'Redirect short URLs to original long URLs',
        'Custom alias support (optional)',
        'Analytics (click tracking)',
        'URL expiration (optional)',
        'User authentication (optional)'
      ],
      nonFunctionalRequirements: [
        'High availability - service must be always accessible',
        'Low latency redirect - users should not notice delay',
        'Scalability - handle millions of URLs',
        'Security - prevent malicious URLs',
        'Reliability - no data loss for redirects'
      ],
      capacityEstimation: {
        traffic: '100M URL shortenings per month, 1B redirects per month',
        storage: '30M URLs stored, ~100 bytes per URL = 3GB',
        bandwidth: 'Write: 100M * 500 bytes = 50GB/month, Read: 1B * 200 bytes = 200GB/month'
      },
      highLevelArchitecture: {
        components: [
          { name: 'Client', type: 'Browser/Mobile App', description: 'Users interact with the service' },
          { name: 'API Gateway', type: 'Load Balancer', description: 'Routes requests to appropriate services' },
          { name: 'URL Service', type: 'Application', description: 'Handles shortening and redirect logic' },
          { name: 'Hash Service', type: 'Application', description: 'Generates unique short codes' },
          { name: 'Cache', type: 'Redis', description: 'Caches popular URLs for fast access' },
          { name: 'Database', type: 'NoSQL', description: 'Stores URL mappings' },
          { name: 'Analytics', type: 'Service', description: 'Tracks clicks and statistics' }
        ],
        flow: 'Client → API Gateway → URL Service → Cache/Database → Analytics'
      },
      databaseDesign: {
        schema: [
          { table: 'urls', columns: 'id (PK), original_url, short_code (unique), created_at, expires_at, user_id, click_count' },
          { table: 'analytics', columns: 'id, short_code (FK), timestamp, referrer, user_agent, country' }
        ],
        nosql: 'DynamoDB/Cassandra - fast lookups by short_code, write-heavy workload',
        sql: 'PostgreSQL - if transaction support needed for analytics'
      },
      apiDesign: {
        endpoints: [
          { method: 'POST', path: '/api/v1/shorten', body: '{ long_url: string, custom_alias?: string }', response: '{ short_url: string }' },
          { method: 'GET', path: '/api/v1/info/:shortCode', response: '{ original_url, created_at, click_count }' },
          { method: 'GET', path: '/:shortCode', description: 'Redirects to original URL' }
        ]
      },
      cachingStrategy: {
        cacheKey: 'short_code',
        cacheValue: 'original_url',
        evictionPolicy: 'LRU with 1M entry limit',
        hitRate: 'Expected 80% for popular URLs'
      },
      scalabilityApproach: [
        'Horizontal scaling with multiple URL service instances',
        'Database sharding by short_code prefix',
        'CDN for static assets',
        'Read replicas for database',
        'Geographic distribution for global users'
      ],
      security: [
        'Validate and sanitize input URLs',
        'Rate limiting per user/IP',
        'URL blacklist for malicious sites',
        'HTTPS for all connections',
        'URL scanning before shortening'
      ],
      interviewTalkingPoints: [
        'Hash collision handling - use base62 or base64 encoding',
        'URL expiration strategy - when and how to clean up',
        'Custom aliases security concerns',
        'Analytics at scale - sampling vs full tracking',
        'Single point of failure elimination'
      ]
    }
  },
  {
    id: 'food-delivery',
    title: 'Food Delivery App',
    difficulty: 'intermediate',
    category: 'fullstack',
    description: 'Design a food delivery platform connecting restaurants, delivery partners, and customers.',
    readingTime: '25 min',
    tags: ['Microservices', 'Real-time', 'Payment'],
    icon: '🍔',
    color: 'orange',
    featured: true,
    content: {
      problemStatement: 'Design a food delivery platform that connects customers, restaurants, and delivery drivers. The system should handle order placement, restaurant preparation, driver assignment, and real-time tracking.',
      functionalRequirements: [
        'User registration and authentication',
        'Restaurant search and menu browsing',
        'Cart and order placement',
        'Restaurant order management',
        'Driver assignment and tracking',
        'Real-time order status updates',
        'Payment processing',
        'Rating and review system',
        'Delivery address management'
      ],
      nonFunctionalRequirements: [
        'High availability - 99.9% uptime',
        'Real-time updates - sub-second latency',
        'Scalability - handle 100K+ concurrent orders',
        'Data consistency for payments',
        'Fault tolerance for order processing'
      ],
      capacityEstimation: {
        traffic: '1M daily active users, 500K orders/day, 50K active drivers',
        storage: 'User data, restaurant data, order history - 10TB+',
        bandwidth: 'Real-time tracking streams, REST APIs'
      },
      highLevelArchitecture: {
        components: [
          { name: 'Mobile App', type: 'Client', description: 'iOS/Android apps for customers and drivers' },
          { name: 'API Gateway', type: 'Gateway', description: 'Routes and authenticates requests' },
          { name: 'User Service', type: 'Microservice', description: 'Authentication and profile management' },
          { name: 'Restaurant Service', type: 'Microservice', description: 'Menu and restaurant management' },
          { name: 'Order Service', type: 'Microservice', description: 'Order lifecycle management' },
          { name: 'Delivery Service', type: 'Microservice', description: 'Driver assignment and tracking' },
          { name: 'Payment Service', type: 'Microservice', description: 'Payment processing' },
          { name: 'Notification Service', type: 'Microservice', description: 'Push notifications' },
          { name: 'WebSocket Server', type: 'Real-time', description: 'Real-time updates' },
          { name: 'Kafka', type: 'Message Queue', description: 'Event streaming between services' }
        ],
        flow: 'Customer → App → API Gateway → Order Service → Restaurant → Driver → Customer'
      },
      databaseDesign: {
        schema: [
          { table: 'users', columns: 'id, name, email, phone, address, role, created_at' },
          { table: 'restaurants', columns: 'id, name, location, rating, menu_items, owner_id' },
          { table: 'orders', columns: 'id, user_id, restaurant_id, status, total, address, created_at' },
          { table: 'deliveries', columns: 'id, order_id, driver_id, status, location, eta' }
        ]
      },
      realTimeFeatures: {
        technology: 'WebSocket with Socket.io',
        events: ['order_placed', 'preparing', 'driver_assigned', 'picked_up', 'delivered'],
        fallback: 'Long polling for older browsers'
      },
      driverMatching: {
        algorithm: 'Nearest driver with capacity',
        factors: ['distance', 'rating', 'acceptance rate', 'current load'],
        optimization: 'Batch matching every 10 seconds'
      },
      paymentFlow: [
        'User adds payment method',
        'Authorization on order placement',
        'Capture on delivery confirmation',
        'Refund on cancellation'
      ],
      scalabilityApproach: [
        'Microservices architecture - scale independently',
        'Database per service',
        'Redis caching for menus and sessions',
        'CDN for static assets',
        'Message queues for async processing',
        'Geospatial indexing for driver matching'
      ],
      interviewTalkingPoints: [
        'Real-time tracking architecture',
        'Driver matching algorithm trade-offs',
        'Handling peak load (lunch/dinner)',
        'Order state machine design',
        'At-least-once delivery guarantee'
      ]
    }
  },
  {
    id: 'chat-application',
    title: 'Chat Application',
    difficulty: 'intermediate',
    category: 'distributed',
    description: 'Design a real-time messaging system like WhatsApp or Slack with millions of concurrent users.',
    readingTime: '30 min',
    tags: ['WebSocket', 'Microservices', 'Real-time'],
    icon: '💬',
    color: 'violet',
    featured: true,
    content: {
      problemStatement: 'Design a real-time chat application that supports millions of users sending messages, media, and participating in group conversations with end-to-end encryption.',
      functionalRequirements: [
        'One-on-one messaging',
        'Group messaging (up to 1000 members)',
        'Message persistence and history',
        'Read receipts and typing indicators',
        'Media sharing (images, videos, files)',
        'Push notifications',
        'Message search',
        'User presence (online/offline)',
        'End-to-end encryption'
      ],
      nonFunctionalRequirements: [
        'Message delivery latency < 100ms',
        '99.99% availability',
        'Support 100K messages/second',
        'Message ordering within conversation',
        'Offline message delivery',
        'Data encryption at rest and in transit'
      ],
      capacityEstimation: {
        traffic: '50M DAU, 10B messages/day, 1M concurrent connections',
        storage: 'Message history, media storage - 1PB+',
        bandwidth: 'Media uploads, real-time streams'
      },
      highLevelArchitecture: {
        components: [
          { name: 'Mobile/Web App', type: 'Client', description: 'User interface' },
          { name: 'API Gateway', type: 'Gateway', description: 'Request routing and auth' },
          { name: 'Auth Service', type: 'Microservice', description: 'Authentication and encryption keys' },
          { name: 'Message Service', type: 'Microservice', description: 'Message storage and retrieval' },
          { name: 'Presence Service', type: 'Microservice', description: 'Online status management' },
          { name: 'Notification Service', type: 'Microservice', description: 'Push notifications' },
          { name: 'Media Service', type: 'Microservice', description: 'File upload and storage' },
          { name: 'WebSocket Server', type: 'Real-time', description: 'Long-lived connections' },
          { name: 'Redis Pub/Sub', type: 'Message Bus', description: 'Inter-server communication' },
          { name: 'Cassandra', type: 'Database', description: 'Message storage' }
        ],
        flow: 'User → WebSocket → Message Service → Redis Pub/Sub → Recipient WebSocket'
      },
      messageDelivery: {
        protocol: 'WebSocket with fallback to HTTP long polling',
        messageFormat: 'Protocol Buffers for efficiency',
        deliveryGuarantee: 'At-least-once with deduplication',
        ordering: 'Lamport timestamps per conversation'
      },
      groupMessaging: {
        approach: 'Fan-out with write-behind',
        readModel: 'Materialized view per user',
        optimization: 'Group membership caching'
      },
      databaseDesign: {
        messages: 'Cassandra - partition by conversation_id, time-range clustering',
        userProfiles: 'PostgreSQL - relational queries',
        presence: 'Redis - in-memory, TTL-based'
      },
      scalabilityApproach: [
        'Sharding by user_id',
        'WebSocket servers with Redis Pub/Sub',
        'Media on object storage (S3)',
        'CDN for media delivery',
        'Connection pooling',
        'Message batching'
      ],
      encryption: {
        type: 'End-to-end with Signal Protocol',
        keyExchange: 'Double Ratchet algorithm',
        storage: 'Server stores encrypted messages only'
      },
      interviewTalkingPoints: [
        'WebSocket connection management at scale',
        'Message ordering in distributed systems',
        'Push notification infrastructure',
        'Group message fan-out optimization',
        'End-to-end encryption key management'
      ]
    }
  },
  {
    id: 'ride-booking',
    title: 'Ride Booking App',
    difficulty: 'intermediate',
    category: 'fullstack',
    description: 'Design a ride-sharing platform like Uber with real-time driver matching and tracking.',
    readingTime: '20 min',
    tags: ['Real-time', 'Maps', 'Matching'],
    icon: '🚗',
    color: 'green',
    featured: true,
    content: {
      problemStatement: 'Design a ride-sharing platform that matches riders with nearby drivers, tracks rides in real-time, handles pricing, and ensures safety.',
      functionalRequirements: [
        'User registration and authentication',
        'Ride request with pickup/dropoff location',
        'Driver matching algorithm',
        'Real-time driver location tracking',
        'Ride status tracking',
        'Dynamic pricing (surge)',
        'Payment processing',
        'Ride history',
        'Safety features (share trip, emergency)'
      ],
      nonFunctionalRequirements: [
        'Match driver within 30 seconds',
        'Real-time location updates every 3 seconds',
        'Handle 1M+ concurrent rides',
        '99.99% availability',
        'Sub-second pricing calculation'
      ],
      highLevelArchitecture: {
        components: [
          { name: 'Mobile App', type: 'Client', description: 'Rider and Driver apps' },
          { name: 'API Gateway', type: 'Gateway', description: 'Request routing' },
          { name: 'User Service', type: 'Microservice', description: 'Authentication, profiles' },
          { name: 'Ride Service', type: 'Microservice', description: 'Ride lifecycle' },
          { name: 'Matching Service', type: 'Microservice', description: 'Driver-rider matching' },
          { name: 'Location Service', type: 'Microservice', description: 'Real-time location tracking' },
          { name: 'Pricing Service', type: 'Microservice', description: 'Dynamic pricing' },
          { name: 'Payment Service', type: 'Microservice', description: 'Payment processing' },
          { name: 'Geo-spatial DB', type: 'Database', description: 'Geospatial queries (PostGIS)' }
        ],
        flow: 'Rider → Request → Matching → Driver → Accept → Track → Complete → Payment'
      },
      driverMatching: {
        algorithm: 'Spatial query for nearest drivers',
        database: 'PostGIS with K-Nearest neighbor search',
        factors: ['distance', 'rating', 'vehicle type', 'surge pricing'],
        optimization: 'Quad-tree indexing'
      },
      locationTracking: {
        protocol: 'WebSocket for real-time',
        frequency: 'Every 3 seconds',
        batching: 'Batch updates to reduce server load',
        fallback: 'HTTP long polling'
      },
      pricingModel: {
        baseFare: '$2.00',
        perMile: '$1.50',
        perMinute: '$0.25',
        surgeMultiplier: '1.5x - 5x based on demand'
      },
      scalabilityApproach: [
        'Sharding by region',
        'Geo-spatial indexing for location queries',
        'Redis for real-time driver cache',
        'Async processing for billing',
        'CDN for static assets'
      ],
      interviewTalkingPoints: [
        'Real-time location tracking architecture',
        'Driver matching algorithm variations',
        'Dynamic pricing calculation',
        'Handling driver no-shows',
        'Safety and emergency features'
      ]
    }
  },
  {
    id: 'video-streaming',
    title: 'Video Streaming Platform',
    difficulty: 'advanced',
    category: 'distributed',
    description: 'Design a video streaming service like Netflix with adaptive bitrate and CDN distribution.',
    readingTime: '35 min',
    tags: ['CDN', 'Video Processing', 'Storage'],
    icon: '🎬',
    color: 'red',
    featured: true,
    content: {
      problemStatement: 'Design a video streaming platform that delivers high-quality video content to millions of users worldwide with adaptive bitrate streaming and minimal buffering.',
      functionalRequirements: [
        'Video upload and processing',
        'Video playback with adaptive bitrate',
        'User authentication and profiles',
        'Content library with search',
        'Watch history and recommendations',
        'Subscription management',
        'Multiple quality options (720p-4K)',
        'Subtitles and closed captions'
      ],
      nonFunctionalRequirements: [
        'Start playback in < 2 seconds',
        'Zero buffering for 99% of sessions',
        'Support 100K concurrent streams',
        'Global distribution with low latency',
        'Video quality adapts to network'
      ],
      capacityEstimation: {
        traffic: '50M active users, 10M daily streams, 500PB storage',
        bandwidth: '100Gbps+ for video delivery',
        encoding: '5 different qualities per video'
      },
      highLevelArchitecture: {
        components: [
          { name: 'Web/Mobile App', type: 'Client', description: 'Video player interface' },
          { name: 'CDN', type: 'Content Delivery', description: 'Edge servers for video delivery' },
          { name: 'Upload Service', type: 'Microservice', description: 'Video upload handling' },
          { name: 'Encoding Service', type: 'Microservice', description: 'Video transcoding pipeline' },
          { name: 'Metadata Service', type: 'Microservice', description: 'Video metadata and search' },
          { name: 'Streaming Service', type: 'Microservice', description: 'HLS/DASH segments' },
          { name: 'Recommendation Engine', type: 'ML Service', description: 'Personalized recommendations' },
          { name: 'Object Storage', type: 'Storage', description: 'S3 for video files' }
        ],
        flow: 'Upload → Transcode → Store → CDN → Player (Adaptive)'
      },
      videoProcessing: {
        pipeline: 'Upload → Validate → Transcode → Generate thumbnails → Store',
        formats: 'HLS (HTTP Live Streaming) or DASH',
        qualities: ['240p', '360p', '480p', '720p', '1080p', '4K'],
        codec: 'H.264 for compatibility, H.265/VP9 for efficiency'
      },
      adaptiveStreaming: {
        protocol: 'HLS or DASH',
        segments: '10-second video chunks',
        manifest: 'Playlist with available qualities',
        clientLogic: 'Player switches quality based on bandwidth'
      },
      cdnStrategy: {
        cachePolicy: 'Edge caching with 24-hour TTL',
        originShield: 'Mid-tier cache for origin offload',
        geoRouting: 'Route to nearest edge server',
        prewarming: 'Cache popular content proactively'
      },
      databaseDesign: {
        videos: 'PostgreSQL - metadata, search',
        users: 'Cassandra - watch history, preferences',
        recommendations: 'Redis - cached recommendations'
      },
      scalabilityApproach: [
        'Multi-CDN strategy for redundancy',
        'Shard by content_id',
        'Encoding pipeline parallelization',
        'Edge computing for metadata',
        'Predictive caching based on trends'
      ],
      interviewTalkingPoints: [
        'Adaptive bitrate streaming mechanics',
        'CDN architecture and caching strategies',
        'Video encoding pipeline optimization',
        'Recommendation system design',
        'Handling flash crowds (release day)'
      ]
    }
  },
  {
    id: 'notification-system',
    title: 'Notification System',
    difficulty: 'beginner',
    category: 'backend',
    description: 'Design a scalable notification system for sending emails, SMS, and push notifications.',
    readingTime: '15 min',
    tags: ['Queue', 'Microservices', 'Pub/Sub'],
    icon: '🔔',
    color: 'amber',
    featured: false,
    content: {
      problemStatement: 'Design a notification system that can send various types of notifications (email, SMS, push) to millions of users with high reliability and scalability.',
      functionalRequirements: [
        'Email notifications',
        'SMS notifications',
        'Push notifications (mobile/web)',
        'Notification preferences',
        'Template management',
        'Delivery status tracking',
        'Scheduled notifications',
        'Batch notifications'
      ],
      nonFunctionalRequirements: [
        'Process 1M notifications/second',
        '99.9% delivery success',
        '< 100ms latency for sending',
        'Retry failed notifications',
        'Handle provider rate limits'
      ],
      highLevelArchitecture: {
        components: [
          { name: 'Client Services', type: 'Producer', description: 'Internal services triggering notifications' },
          { name: 'Notification API', type: 'Gateway', description: 'REST API for notification requests' },
          { name: 'Worker Service', type: 'Consumer', description: 'Processes notification jobs' },
          { name: 'Email Provider', type: 'External', description: 'SendGrid, SES' },
          { name: 'SMS Provider', type: 'External', description: 'Twilio, SNS' },
          { name: 'Push Provider', type: 'External', description: 'FCM, APNs' },
          { name: 'Redis', type: 'Queue', description: 'Job queue management' },
          { name: 'Database', type: 'Storage', description: 'Notification logs, templates' }
        ],
        flow: 'Service → API → Queue → Worker → Provider → User'
      },
      queueDesign: {
        queueType: 'Priority queue with Redis',
        priorities: ['high', 'normal', 'low'],
        retries: '3 attempts with exponential backoff',
        deadLetter: 'Move to DLQ after max retries'
      },
      templateManagement: {
        approach: 'Handlebars-style templates',
        variables: 'Dynamic content replacement',
        versioning: 'Template versioning for rollback'
      },
      scalabilityApproach: [
        'Horizontal scaling of workers',
        'Rate limiting per provider',
        'Provider failover (multi-provider)',
        'Batch processing for efficiency',
        'Geographic distribution'
      ],
      interviewTalkingPoints: [
        'Handling provider failures and retries',
        'Rate limiting and quotas',
        'Notification tracking and analytics',
        'Template versioning',
        'Multi-channel delivery orchestration'
      ]
    }
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Platform',
    difficulty: 'intermediate',
    category: 'fullstack',
    description: 'Design a full-featured e-commerce platform with product catalog, cart, checkout, and payments.',
    readingTime: '30 min',
    tags: ['Microservices', 'Database', 'Payment'],
    icon: '🛒',
    color: 'cyan',
    featured: false,
    content: {
      problemStatement: 'Design a scalable e-commerce platform that handles product catalog, shopping cart, checkout process, payment processing, and order management.',
      functionalRequirements: [
        'Product catalog with search',
        'Shopping cart management',
        'Checkout flow',
        'Payment processing',
        'Order management',
        'Inventory management',
        'User accounts and addresses',
        'Reviews and ratings',
        'Discounts and coupons'
      ],
      nonFunctionalRequirements: [
        'Handle 10K+ concurrent users',
        '99.99% availability during sales',
        'Sub-second page load',
        'ACID transactions for payments',
        'Handle flash sales'
      ],
      highLevelArchitecture: {
        components: [
          { name: 'Web/Mobile', type: 'Client', description: 'Storefront interface' },
          { name: 'API Gateway', type: 'Gateway', description: 'Request routing' },
          { name: 'Product Service', type: 'Microservice', description: 'Catalog management' },
          { name: 'Cart Service', type: 'Microservice', description: 'Shopping cart' },
          { name: 'Order Service', type: 'Microservice', description: 'Order processing' },
          { name: 'Payment Service', type: 'Microservice', description: 'Payment processing' },
          { name: 'Inventory Service', type: 'Microservice', description: 'Stock management' },
          { name: 'Search Service', type: 'Microservice', description: 'Product search (Elasticsearch)' }
        ],
        flow: 'Browse → Cart → Checkout → Payment → Order → Inventory'
      },
      cartDesign: {
        storage: 'Redis for active carts',
        persistence: 'MySQL for cart history',
        ttl: '30-day cart expiration'
      },
      checkoutFlow: [
        'Review cart items',
        'Enter/select shipping address',
        'Apply discounts',
        'Select payment method',
        'Confirm order',
        'Process payment'
      ],
      inventoryManagement: {
        strategy: 'Optimistic locking with retry',
        safetyStock: 'Reserve stock during checkout',
        restocking: 'Automatic triggers based on threshold'
      },
      scalabilityApproach: [
        'Read replicas for product catalog',
        'Redis caching for hot products',
        'Elasticsearch for search',
        'Event-driven for order processing',
        'Database sharding by user_id'
      ],
      interviewTalkingPoints: [
        'Distributed transaction patterns',
        'Inventory race conditions',
        'Payment idempotency',
        'Handling high-concurrency sales',
        'Search and filtering at scale'
      ]
    }
  },
  {
    id: 'ticket-booking',
    title: 'Online Ticket Booking',
    difficulty: 'advanced',
    category: 'distributed',
    description: 'Design a ticket booking system like BookMyShow with seat selection and payment handling.',
    readingTime: '25 min',
    tags: ['Database', 'Transactions', 'Real-time'],
    icon: '🎫',
    color: 'pink',
    featured: false,
    content: {
      problemStatement: 'Design a ticket booking system for movies, events, and transportation with real-time seat selection and secure payments.',
      functionalRequirements: [
        'Event/movie listing',
        'Seat selection (interactive map)',
        'Booking confirmation',
        'Payment processing',
        'Ticket delivery (QR code)',
        'Waitlist for sold-out events',
        'Cancellation and refund',
        'Seat lock during checkout'
      ],
      nonFunctionalRequirements: [
        'Handle 100K concurrent users for popular events',
        'Seat lock timeout (10 minutes)',
        'ACID for booking transactions',
        'Real-time seat availability updates',
        'Prevent double booking'
      ],
      highLevelArchitecture: {
        components: [
          { name: 'Web/App', type: 'Client', description: 'User interface' },
          { name: 'API Gateway', type: 'Gateway', description: 'Routing' },
          { name: 'Event Service', type: 'Microservice', description: 'Event management' },
          { name: 'Booking Service', type: 'Microservice', description: 'Booking logic' },
          { name: 'Seat Service', type: 'Microservice', description: 'Seat management, locking' },
          { name: 'Payment Service', type: 'Microservice', description: 'Payments' },
          { name: 'Notification Service', type: 'Microservice', description: 'Tickets, confirmations' },
          { name: 'Redis', type: 'Cache', description: 'Real-time seat availability' }
        ],
        flow: 'Select Event → Choose Seats → Lock → Pay → Confirm → Ticket'
      },
      seatLocking: {
        mechanism: 'Redis-based distributed lock',
        timeout: '10 minutes',
        autoRelease: 'On timeout or explicit release',
        concurrent: 'Optimistic locking with version'
      },
      databaseDesign: {
        events: 'PostgreSQL - event metadata',
        bookings: 'PostgreSQL - ACID transactions',
        seats: 'Cassandra - high write throughput'
      },
      concurrencyHandling: [
        'Redis for fast seat availability',
        'Distributed locking for seat reservation',
        'Queue-based payment processing',
        'Idempotent booking operations'
      ],
      scalabilityApproach: [
        'Shard by event_id',
        'Redis pub/sub for real-time updates',
        'Read replicas for event listing',
        'Async payment processing',
        'CDN for static event images'
      ],
      interviewTalkingPoints: [
        'Distributed locking for seat booking',
        'Handling concurrent booking race conditions',
        'Payment failure and refund flow',
        'Waitlist implementation',
        'Ticket transfer/split booking'
      ]
    }
  }
]

export const categories = [
  { id: 'beginner', name: 'Beginner', icon: '🌱', color: 'emerald', count: 2 },
  { id: 'intermediate', name: 'Intermediate', icon: '🌿', color: 'amber', count: 4 },
  { id: 'advanced', name: 'Advanced', icon: '🌳', color: 'red', count: 2 },
  { id: 'backend', name: 'Backend Systems', icon: '⚙️', color: 'blue', count: 2 },
  { id: 'distributed', name: 'Distributed Systems', icon: '🌐', color: 'violet', count: 2 },
  { id: 'fullstack', name: 'Full Stack', icon: '🎯', color: 'cyan', count: 2 }
]

export const tags = [
  'Database', 'Cache', 'API Design', 'Microservices', 'Real-time', 'Payment',
  'WebSocket', 'Maps', 'CDN', 'Queue', 'Load Balancer', 'Scalability'
]