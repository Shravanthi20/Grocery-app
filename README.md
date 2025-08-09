# Grocery Store App

A comprehensive grocery store application built with Electron.js for desktop platforms.

## Features

- 🛒 **Multiple Product Categories**: Browse through various categories including:
  - Snacks and Branded Foods
  - Beauty & Hygiene
  - Fruits and Vegetables
  - Bakery, Cakes & Dairy
  - Egg, Meats & Fish
  - Beverages

- 🎨 **Modern UI**: Clean and intuitive interface with grid-based product display
- 💳 **Payment System**: Cash on delivery payment option
- 🖥️ **Cross-Platform**: Works on Windows, macOS, and Linux
- 🔒 **Secure**: Built with Electron security best practices

## Product Categories

### Food & Beverages
- Fresh fruits and vegetables
- Dairy products and vegan alternatives
- Meat, fish, and eggs
- Bakery items and pastries
- Beverages including juices, tea, coffee, and soft drinks
- Snacks, chocolates, and branded foods

### Personal Care
- Beauty and makeup products
- Hair care
- Hygiene products
- Health and medicine
- Fragrances and deodorants

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/grocery-store-app.git
   cd grocery-store-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```

## Development

### Scripts
- `npm start` - Start the application
- `npm run dev` - Start in development mode with DevTools
- `npm run build` - Build for all platforms
- `npm run build-win` - Build for Windows
- `npm run build-mac` - Build for macOS
- `npm run build-linux` - Build for Linux
- `npm run dist` - Create distributable packages
- `npm run clean` - Clean build directories

### Building for Distribution

#### Windows
```bash
npm run build-win
```

#### macOS
```bash
npm run build-mac
```

#### Linux
```bash
npm run build-linux
```

#### All Platforms
```bash
npm run build
```

## Project Structure

```
grocery-store-app/
├── assets/                 # App icons and images
├── dist/                   # Build outputs
├── index.js               # Main Electron process
├── preload.js             # Preload script for security
├── package.json           # Dependencies and scripts
├── ui_frameIntro.html     # Main entry page
├── ui_homePage.html       # Home page with categories
├── ui_payment.html        # Payment interface
├── group_proj.css         # Main stylesheet
└── [category].html        # Individual product category pages
```

## Security Features

- Context isolation enabled
- Node integration disabled in renderer
- Preload script for secure API exposure
- Prevention of new window creation
- Web security enabled

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with [Electron.js](https://www.electronjs.org/)
- Icons and images from various sources
- Modern UI design principles

## Support

If you encounter any issues or have questions, please open an issue on the GitHub repository.

---

**Happy Shopping! 🛒**
