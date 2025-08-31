// Application constants
import { config } from '../config/environment';

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    PROFILE: '/auth/profile'
  },
  PRODUCTS: {
    LIST: '/products',
    DETAIL: '/products/:id',
    SEARCH: '/products/search',
    CATEGORIES: '/products/categories',
    BRANDS: '/products/brands'
  },
  CART: {
    GET: '/cart',
    ADD: '/cart/add',
    UPDATE: '/cart/update',
    REMOVE: '/cart/remove',
    CLEAR: '/cart/clear'
  },
  ORDERS: {
    LIST: '/orders',
    CREATE: '/orders',
    DETAIL: '/orders/:id',
    CANCEL: '/orders/:id/cancel'
  },
  WISHLIST: {
    GET: '/wishlist',
    ADD: '/wishlist/add',
    REMOVE: '/wishlist/remove'
  },
  MESSAGES: {
    LIST: '/messages',
    SEND: '/messages/send',
    CONVERSATION: '/messages/conversation/:id'
  }
};

// Application Routes
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  PRODUCT_DETAIL: '/description',
  CART: '/checkout',
  CATEGORY: '/category',
  OFFERS: '/offers',
  GIFTS: '/gifts',
  PROJECTS: '/projects',
  MENU: '/menu',
  HELP: '/help',
  PROFILE: '/profile',
  ORDERS: '/orders',
  WISHLIST: '/wishlist',
  SETTINGS: '/settings',
  MESSAGES: '/messages'
};

// Local Storage Keys
export const STORAGE_KEYS = {
  USER: 'currentUser',
  CART: 'cart',
  ORDERS: 'orders',
  WISHLIST: 'wishlist',
  PREFERENCES: 'userPreferences',
  THEME: 'theme',
  LANGUAGE: 'language'
};

// Application Settings
export const APP_SETTINGS = {
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 12,
    MAX_PAGE_SIZE: 50
  },
  CART: {
    MAX_QUANTITY: 10,
    SESSION_TIMEOUT: 30 * 60 * 1000 // 30 minutes
  },
  SEARCH: {
    MIN_QUERY_LENGTH: 2,
    DEBOUNCE_DELAY: 300
  },
  IMAGES: {
    PLACEHOLDER: '/placeholder-image.jpg',
    MAX_SIZE: 5 * 1024 * 1024, // 5MB
    ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/webp']
  }
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded'
};

// Payment Methods
export const PAYMENT_METHODS = {
  CREDIT_CARD: 'credit_card',
  DEBIT_CARD: 'debit_card',
  PAYPAL: 'paypal',
  APPLE_PAY: 'apple_pay',
  GOOGLE_PAY: 'google_pay'
};

// Product Categories
export const PRODUCT_CATEGORIES = [
  'Mobile accessory',
  'Electronics',
  'Smartphones',
  'Modern tech',
  'Home Appliances',
  'Computers',
  'Gaming',
  'Audio & Video',
  'Clothing',
  'Sports',
  'Books',
  'Health & Beauty'
];

// Brands
export const BRANDS = [
  'Samsung',
  'Apple',
  'Huawei',
  'Pocco',
  'Lenovo',
  'Sony',
  'LG',
  'Microsoft'
];

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'Please log in to continue.',
  FORBIDDEN: 'You do not have permission to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  SERVER_ERROR: 'Server error. Please try again later.',
  VALIDATION_ERROR: 'Please check your input and try again.',
  CART_EMPTY: 'Your cart is empty.',
  OUT_OF_STOCK: 'This item is currently out of stock.'
};

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Successfully logged in!',
  REGISTER_SUCCESS: 'Account created successfully!',
  CART_ADDED: 'Item added to cart!',
  CART_UPDATED: 'Cart updated successfully!',
  ORDER_PLACED: 'Order placed successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  WISHLIST_ADDED: 'Item added to wishlist!',
  MESSAGE_SENT: 'Message sent successfully!'
};

// Feature Flags (from environment)
export const FEATURES = config.features;

// Social Media Links
export const SOCIAL_LINKS = config.social;