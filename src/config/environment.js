// Environment configuration
// This file safely exports environment variables for use throughout the app

export const config = {
  // App Configuration
  app: {
    name: import.meta.env.VITE_APP_NAME || 'Brand - Ecommerce Store',
    version: import.meta.env.VITE_APP_VERSION || '1.0.0',
    description: import.meta.env.VITE_APP_DESCRIPTION || 'Modern ecommerce platform',
    debugMode: import.meta.env.VITE_DEBUG_MODE === 'true',
    mockApi: import.meta.env.VITE_MOCK_API === 'true'
  },

  // API Configuration
  api: {
    baseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.yourstore.com',
    timeout: parseInt(import.meta.env.VITE_API_TIMEOUT) || 10000
  },

  // Database Configuration
  database: {
    supabaseUrl: import.meta.env.VITE_SUPABASE_URL,
    supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY
  },

  // Payment Configuration
  payment: {
    stripePublishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
  },

  // Analytics
  analytics: {
    googleAnalyticsId: import.meta.env.VITE_GOOGLE_ANALYTICS_ID,
    facebookPixelId: import.meta.env.VITE_FACEBOOK_PIXEL_ID,
    enabled: import.meta.env.VITE_ENABLE_ANALYTICS === 'true'
  },

  // Email Service
  email: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  },

  // CDN/Storage
  storage: {
    cloudinaryCloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
    awsS3Bucket: import.meta.env.VITE_AWS_S3_BUCKET
  },

  // Social Media
  social: {
    facebook: import.meta.env.VITE_FACEBOOK_URL || 'https://facebook.com/yourstore',
    twitter: import.meta.env.VITE_TWITTER_URL || 'https://twitter.com/yourstore',
    instagram: import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/yourstore',
    linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://linkedin.com/company/yourstore'
  },

  // Feature Flags
  features: {
    analytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    chatSupport: import.meta.env.VITE_ENABLE_CHAT_SUPPORT === 'true',
    wishlist: import.meta.env.VITE_ENABLE_WISHLIST === 'true',
    reviews: import.meta.env.VITE_ENABLE_REVIEWS === 'true'
  }
};

// Validation function to check if required environment variables are set
export const validateEnvironment = () => {
  const requiredVars = [
    'VITE_APP_NAME'
  ];

  const missing = requiredVars.filter(varName => !import.meta.env[varName]);
  
  if (missing.length > 0) {
    console.warn('Missing environment variables:', missing);
  }

  return missing.length === 0;
};

// Helper function to check if we're in development mode
export const isDevelopment = () => {
  return import.meta.env.DEV;
};

// Helper function to check if we're in production mode
export const isProduction = () => {
  return import.meta.env.PROD;
};