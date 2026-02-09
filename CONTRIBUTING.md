# Contributing to Store Navigator

First off, thank you for considering contributing to Store Navigator! It's people like you that make Store Navigator such a great tool.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Style Guidelines](#style-guidelines)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)
- [Feature Requests](#feature-requests)

## Code of Conduct

By participating in this project, you are expected to uphold our [Code of Conduct](CODE_OF_CONDUCT.md). Please report unacceptable behavior to [project-email@example.com].

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Git
- Basic knowledge of React, TypeScript, and Express.js

### Development Setup

1. **Fork the repository**
   ```bash
   # Click "Fork" on GitHub, then clone your fork
   git clone https://github.com/YOUR-USERNAME/store-navigator.git
   cd store-navigator
   ```

2. **Set up the development environment**
   ```bash
   # Install all dependencies
   npm run setup
   
   # Start development servers
   npm run dev
   ```

3. **Create a branch for your feature**
   ```bash
   git checkout -b feature/amazing-feature
   ```

## How to Contribute

### Types of Contributions

We welcome all types of contributions:
- 🐛 **Bug fixes**
- ✨ **New features**
- 📝 **Documentation improvements**
- 🎨 **UI/UX enhancements**
- ⚡ **Performance optimizations**
- 🧪 **Tests**
- 🔧 **Build/tooling improvements**

### Areas Needing Help

- **Database Integration**: Replace in-memory storage with PostgreSQL/MongoDB
- **Mobile Responsiveness**: Improve mobile experience
- **Testing**: Add unit and integration tests
- **Accessibility**: Improve ARIA labels and keyboard navigation
- **Performance**: Optimize route calculation algorithms
- **Internationalization**: Add multi-language support
- **Documentation**: Improve API docs and user guides

## Style Guidelines

### TypeScript/JavaScript

- Use TypeScript strict mode
- Prefer functional components with hooks
- Use descriptive variable and function names
- Add JSDoc comments for complex functions
- Use interfaces over types when possible

```typescript
// Good
interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  position: { x: number; y: number };
}

/**
 * Calculates the optimal route through the store
 * @param items - List of items to collect
 * @param startPosition - Starting position in the store
 * @returns Optimized route with distances
 */
function calculateOptimalRoute(items: ShoppingItem[], startPosition: Position): Route {
  // Implementation
}
```

### React Components

- Use functional components with hooks
- Extract custom hooks for reusable logic
- Keep components focused on single responsibilities
- Use TypeScript interfaces for props

```tsx
// Good
interface StoreMapProps {
  items: ShoppingItem[];
  route?: Route;
  onItemClick?: (item: ShoppingItem) => void;
}

export const StoreMap: React.FC<StoreMapProps> = ({ 
  items, 
  route, 
  onItemClick 
}) => {
  // Component implementation
};
```

### CSS/Styling

- Use Tailwind CSS classes
- Avoid custom CSS unless necessary
- Maintain responsive design
- Follow mobile-first approach

### File Organization

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Generic components (Button, Modal, etc.)
│   └── specific/       # Feature-specific components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── types/              # TypeScript type definitions
└── constants/          # Application constants
```

## Commit Messages

Use conventional commit format:

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only changes
- `style`: Code style changes (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

### Examples

```bash
# Good commit messages
feat(shopping): add image OCR for shopping lists
fix(route): correct distance calculation algorithm
docs(readme): update installation instructions
style(components): format with prettier
refactor(api): extract route optimization to service
test(shopping): add unit tests for list processing
chore(deps): update dependencies to latest versions
```

## Pull Request Process

1. **Update documentation** if you're changing functionality
2. **Add tests** for new features (when test framework is available)
3. **Update the README** if you're adding features that need explanation
4. **Ensure the build passes** - run `npm run build` for both frontend and backend
5. **Test manually** - make sure your changes work as expected
6. **Write a clear PR description** using our template

### PR Template

Your PR should include:
- **Description**: What does this PR do?
- **Type**: Bug fix, feature, docs, etc.
- **Testing**: How did you test this?
- **Screenshots**: If UI changes, include before/after
- **Breaking Changes**: Any breaking changes?
- **Related Issues**: Link to related issues

### Review Process

- PRs require at least one review
- Address all review feedback
- Keep PRs focused and reasonably sized
- Be patient - maintainers are volunteers

## Issue Reporting

### Before Creating an Issue

1. **Search existing issues** - your issue might already exist
2. **Try the latest version** - bug might be already fixed
3. **Check documentation** - make sure it's not user error

### Bug Reports

Include:
- **Environment**: OS, Node.js version, browser
- **Steps to reproduce**: Detailed steps
- **Expected vs actual behavior**
- **Screenshots/videos** if applicable
- **Error messages**: Full error messages and stack traces
- **Code samples**: Minimal reproducible example

### Good Bug Report Example

```
Title: OCR fails to recognize text in uploaded images

Environment:
- OS: Windows 11
- Node.js: 18.17.0
- Browser: Chrome 118

Steps to reproduce:
1. Go to customer app
2. Upload image with shopping list (attached)
3. Click "Process Image"
4. See error in console

Expected: Text should be extracted and displayed
Actual: Error "Tesseract worker failed" appears

Error message:
[Full error message here]

Attachments:
[Sample image that fails]
```

## Feature Requests

### Before Requesting

- Check if the feature already exists
- Search existing feature requests
- Consider if it fits the project's scope

### Good Feature Request

```
Title: Add support for barcode scanning

**Problem**: Customers need to manually type item names, which is time-consuming

**Solution**: Add barcode scanning functionality using device camera

**Benefits**:
- Faster item entry
- Reduced typing errors
- Better mobile experience

**Implementation ideas**:
- Use ZXing or QuaggaJS library
- Add camera permission handling
- Integrate with existing item database

**Alternative solutions**: Voice input, auto-complete suggestions
```

## Development Tips

### Running Tests
```bash
# When testing framework is added
npm run test
npm run test:watch
npm run test:coverage
```

### Debugging

- Use browser dev tools for frontend debugging
- Use VS Code debugger for backend
- Check console for errors
- Use React Developer Tools extension

### Code Quality

```bash
# Check TypeScript types
npm run type-check

# Format code (when prettier is added)
npm run format

# Lint code (when eslint is added)
npm run lint
```

## Getting Help

- **Documentation**: Check [INSTALL.md](INSTALL.md) first
- **Issues**: Create an issue for bugs or questions
- **Discussions**: Use GitHub Discussions for general questions
- **Email**: [project-email@example.com] for sensitive matters

## Recognition

Contributors will be:
- Listed in the README
- Mentioned in release notes
- Added to the GitHub contributors section

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing! 🎉