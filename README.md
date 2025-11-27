# E-Commerce Angular Application

A simple, modern e-commerce web application built with Angular 19 featuring product catalog, shopping cart, and responsive design.

## Features

- **Product Catalog**: Browse products with search and category filtering
- **Shopping Cart**: Add, remove, and manage items in cart
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with smooth interactions
- **Real-time Updates**: Cart updates and item counts in real-time

## Technologies Used

- Angular 19 (Standalone Components)
- TypeScript
- RxJS for state management
- CSS Grid and Flexbox for responsive layouts
- Angular Router for navigation

## Project Structure

```
src/app/
├── components/           # UI Components
│   ├── header.component.ts
│   ├── home.component.ts
│   ├── product-list.component.ts
│   └── cart.component.ts
├── models/              # Data Models
│   └── product.model.ts
├── services/            # Business Logic
│   ├── product.service.ts
│   └── cart.service.ts
└── app.routes.ts        # Routing Configuration
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Angular CLI (v19 or higher)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development Server

Start the development server:

```bash
ng serve
```

Navigate to `http://localhost:4200/` in your browser. The application will automatically reload when you make changes.

### Available Scripts

- `ng serve` - Start development server
- `ng build` - Build for production
- `ng test` - Run unit tests
- `ng lint` - Run linting

## Usage

1. **Home Page**: View featured products and navigation
2. **Product Catalog**: Browse all products with search and filtering
3. **Shopping Cart**: Manage items, quantities, and view total
4. **Responsive**: Works seamlessly on all screen sizes

## Future Enhancements

- User authentication and profiles
- Product details pages
- Checkout and payment processing
- Order history and tracking
- Admin panel for product management
- Backend API integration

## Development Guidelines

- Follow Angular style guide and best practices
- Use TypeScript for type safety
- Keep components small and focused
- Use services for data management
- Implement responsive design patterns

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is for educational and demonstration purposes.
