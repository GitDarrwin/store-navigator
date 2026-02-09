# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-02-09

### Added
- Initial release of Store Navigator
- Customer shopping list upload functionality
  - Text input for shopping lists
  - File upload for .txt files
  - Image upload with OCR text extraction using Tesseract.js
- Route optimization using nearest-neighbor algorithm
- Interactive SVG-based store map visualization
- Admin dashboard for store management
  - Store layout configuration
  - Item management (add, edit, delete)
  - Item position setting on store map
- Real-time customer tracking
  - Customer entry/exit recording
  - Current customer count display
  - Basic statistics (daily visitors, average visit time)
- RESTful API with Express.js and TypeScript
  - Store management endpoints
  - Customer tracking endpoints
  - Shopping list processing endpoints
  - File upload handling with Multer
- React frontend with TypeScript
  - Responsive design with Tailwind CSS
  - Modern UI components
  - React Router for navigation
- Docker support
  - Multi-stage Dockerfile for production
  - Docker Compose configuration
- CI/CD pipeline with GitHub Actions
  - Automated testing
  - Docker image building
  - Multi-version Node.js testing
- Comprehensive documentation
  - Installation guide (INSTALL.md)
  - Contributing guidelines (CONTRIBUTING.md)
  - GitHub publishing guide (PUBLISHING.md)
  - API documentation in README
- Development tooling
  - Automated setup script
  - Development server scripts
  - TypeScript configuration
  - Vite build system for frontend

### Tech Stack
- **Frontend**: React 18, TypeScript 5.3, Tailwind CSS 3.3, Vite 5
- **Backend**: Node.js 18+, Express 4.18, TypeScript 5.3
- **OCR**: Tesseract.js 5.0
- **File Upload**: Multer 1.4
- **Development**: ts-node-dev, Concurrently
- **Containerization**: Docker, Docker Compose
- **CI/CD**: GitHub Actions

### Features
- 📝 Text-based shopping list input
- 📁 File upload support (.txt files)
- 📷 Image OCR for handwritten/printed shopping lists
- 🗺 Interactive store map with route visualization
- 🎢 Route optimization for efficient shopping
- 🔧 Admin interface for store management
- 📊 Real-time customer analytics
- 📦 Containerized deployment ready
- ⚡ Fast development setup with single command

### Security
- CORS configuration for secure API access
- File type validation for uploads
- Input sanitization for text processing
- Environment variable configuration

## [Unreleased]

### Planned Features
- Database integration (PostgreSQL/MongoDB)
- User authentication and authorization
- Mobile app with barcode scanning
- Real-time customer tracking with IoT sensors
- Heat maps for store traffic analysis
- Inventory management integration
- Multi-store support
- Advanced analytics and reporting
- Push notifications
- Offline mode support
- Internationalization (i18n)
- Accessibility improvements (WCAG compliance)
- Progressive Web App (PWA) features
- Voice input for shopping lists
- Social sharing of shopping routes
- Integration with popular grocery stores APIs

### Known Issues
- OCR accuracy depends on image quality
- In-memory storage loses data on server restart
- Route optimization uses simple nearest-neighbor (not optimal for all cases)
- No real-time updates between admin and customer views
- Limited error handling for edge cases

### Breaking Changes
None - this is the initial release.

---

## Version History

- **v1.0.0** - Initial release with core functionality
- **Future versions** - Database integration, mobile app, advanced features

## Migration Guide

For future versions, migration guides will be provided here.

## Support

For issues and questions:
- Create an issue on GitHub
- Check existing issues before creating new ones
- Include environment details in bug reports

---

*Note: This project follows semantic versioning. Version numbers indicate:*
- *MAJOR.MINOR.PATCH*
- *MAJOR: incompatible API changes*
- *MINOR: new functionality (backward compatible)*
- *PATCH: bug fixes (backward compatible)*