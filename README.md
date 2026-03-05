# Cypress Automation Testing - Playground

A comprehensive Cypress automation testing project for learning and practicing end-to-end (E2E) testing with modern web applications.

## 📋 Overview

This project contains automated E2E tests for the [Bondar Academy Playground](https://playground.bondaracademy.com/), covering various UI components, form interactions, and user workflows.

## 🛠️ Tech Stack

- **Cypress**: `^15.10.0` - Modern E2E testing framework
- **Node.js**: JavaScript runtime
- **JavaScript**: Test scripting language

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cypress-playground
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🚀 Running Tests

### Open Cypress Test Runner (Interactive Mode)
```bash
npx cypress open
```
This opens the Cypress Test Runner where you can:
- View all available tests
- Run tests interactively
- Watch test execution in real-time
- Debug failures

### Run Tests in Headless Mode
```bash
npx cypress run
```

### Run Specific Test File
```bash
npx cypress run --spec "cypress/e2e/firstTest.cy.js"
```

### Run Tests with Specific Browser
```bash
npx cypress run --browser chrome
npx cypress run --browser firefox
```

## 📁 Project Structure

```
cypress-playground/
├── cypress/
│   ├── e2e/                    # End-to-end test files
│   │   ├── firstTest.cy.js     # Basic selector tests and form interactions
│   │   └── ui-components.cy.js # UI component testing (input fields, radio buttons, etc.)
│   ├── fixtures/               # Static test data
│   │   ├── example.json
│   │   ├── profile.json
│   │   └── users.json
│   ├── screenshots/            # Captured screenshots on test failure
│   ├── support/                # Custom commands and configurations
│   │   ├── commands.js         # Custom Cypress commands
│   │   └── e2e.js              # E2E support file
│   └── videos/                 # Test execution videos (generated)
├── test-results/               # Test results and reports
├── cypress.config.js           # Cypress configuration
├── package.json                # Project dependencies and scripts
└── README.md                   # This file
```

## ⚙️ Configuration

### cypress.config.js

```javascript
- Base URL: https://playground.bondaracademy.com/
- Viewport Width: 1280px
- Viewport Height: 720px
- Environment: Production
```

## 📝 Test Files

### 1. firstTest.cy.js
Tests basic Cypress selectors and element selection techniques:
- Tag selectors
- ID selectors
- Class selectors
- Attribute selectors
- Combined selector strategies

### 2. ui-components.cy.js
Tests interactive UI components:
- Input field interactions and validation
- Radio button selections
- Form layouts and grid systems
- Authentication workflows

## 🎯 Test Scenarios

### Form Testing
- Form element selection and interaction
- Input field typing and clearing
- Form submission and validation
- Email and password field handling

### UI Component Testing
- Radio button selection
- Checkbox interactions
- Dropdown selections
- Button clicks and verifications

### Navigation Testing
- Menu and navigation clicks
- Page transitions
- Component layout navigation

## 📊 Test Data

The `fixtures/` folder contains reusable test data:
- **example.json**: Sample test data
- **profile.json**: User profile data
- **users.json**: User dataset for batch testing

## 🔧 Custom Commands

Custom Cypress commands are defined in `cypress/support/commands.js`. Extend these for frequently used testing patterns.

## 💡 Best Practices

1. **Use descriptive test names**: Clearly indicate what is being tested
2. **Use Page Object Model**: Organize selectors and interactions
3. **Reuse fixtures**: Use `cy.fixture()` for test data
4. **Wait for elements**: Use appropriate wait strategies
5. **Clean up**: Use `beforeEach` and `afterEach` hooks
6. **Error handling**: Add proper assertions and error checks

## 🐛 Debugging

### View Test Details
```bash
npx cypress open --dev
```

### Debug a Single Test
```bash
npx cypress run --spec "cypress/e2e/ui-components.cy.js" --headed
```

### Use Cypress Debugger
```javascript
cy.debug() // Pauses execution
cy.log() // Logs to Cypress command log
```

## 📖 Resources

- [Cypress Documentation](https://docs.cypress.io/)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [API Reference](https://docs.cypress.io/api/table-of-contents)
- [Bondar Academy](https://bondaracademy.com/)

## 🤝 Contributing

1. Create a new branch for your changes
2. Write clear test descriptions
3. Follow the existing code style
4. Ensure all tests pass before submitting

## 📄 License

This project is for educational purposes as part of Cypress automation learning.

## 📧 Support

For issues or questions, refer to the Cypress documentation or Bondar Academy resources.

---

**Last Updated**: March 2026
