# Brand - Ecommerce Store

A modern, responsive ecommerce platform built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **User Authentication**: Secure login and registration system
- **Shopping Cart**: Add, remove, and manage cart items
- **Product Catalog**: Browse products with advanced filtering
- **Order Management**: Track orders and view order history
- **Wishlist**: Save favorite items for later
- **User Profiles**: Manage account settings and preferences
- **Real-time Messaging**: Chat with sellers and support
- **Multiple Pages**: Category browsing, offers, gifts, projects, and more

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite 6
- **Styling**: Tailwind CSS 4
- **Routing**: React Router DOM
- **Icons**: React Icons
- **State Management**: React Context API

## 📦 Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env
   ```
   Fill in your actual values in the `.env` file.

4. Start the development server:
   ```bash
   npm run dev
   ```

## 🔐 Environment Variables

The application uses environment variables for configuration. See `.env.example` for all available options.

### Required Variables:
- `VITE_APP_NAME`: Your application name
- `VITE_SUPABASE_URL`: Supabase project URL (if using database)
- `VITE_SUPABASE_ANON_KEY`: Supabase anonymous key
- `VITE_STRIPE_PUBLISHABLE_KEY`: Stripe publishable key (for payments)

### Optional Variables:
- Analytics, social media links, feature flags, etc.

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Auth/           # Authentication components
│   ├── Pages/          # Page components
│   └── Subpages/       # Sub-page components
├── context/            # React Context providers
├── data/               # Static data and mock data
├── config/             # Configuration files
└── styles/             # CSS and styling files
```

## 🔒 Security

- Environment variables are properly configured
- Sensitive data is excluded from version control
- API keys and secrets are stored securely
- Input validation and sanitization

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first design approach
- Tablet and desktop optimizations
- Touch-friendly interfaces
- Optimized navigation for all screen sizes

## 🚀 Deployment

1. Build the application:
   ```bash
   npm run build
   ```

2. The `dist/` folder contains the production build
3. Deploy to your preferred hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the Help page in the application
- Contact our support team
- Review the documentation

---

Built with ❤️ using modern web technologies