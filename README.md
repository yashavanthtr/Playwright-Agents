# 🎭 POC Playwright Agents – SauceDemo

A Proof of Concept demonstrating AI-assisted test automation using **Playwright, TypeScript, and Playwright Test Agents** against the SauceDemo demo application.

This project explores how AI agents can assist in test planning, test generation, browser execution, and test failure analysis.

## 🎯 Project Overview

The project demonstrates an AI-driven Playwright testing workflow that helps:

- Generate test strategies from Product Requirements Documents (PRDs).
- Create structured test plans from application requirements.
- Generate Playwright test specifications from test plans.
- Execute end-to-end tests against a real browser.
- Analyze and repair failing locators or assertions when UI behavior changes.

**Application Under Test:** [SauceDemo](https://www.saucedemo.com)

## 🏗️ Project Architecture

```
       Product Requirements Document
                    |
                    v
             Playwright Planner
                    |
                    v
                Test Plan
                    |
                    v
            Playwright Generator
                    |
                    v
           Playwright Test Specs
                    |
                    v
             Browser Execution
                    |
                    v
             Test Results
                    |
                    v
              Test Healer
                    |
                    v
           Failure Analysis & Fixes
```

## 💻 Technology Stack

| Technology             | Purpose                                      |
| ---------------------- | -------------------------------------------- |
| Playwright             | End-to-end browser automation                |
| TypeScript             | Programming language                         |
| Node.js                | JavaScript runtime                           |
| Playwright Test Agents | AI-assisted planning, generation and healing |
| Git & GitHub           | Version control                              |
| GitHub Actions         | CI/CD automation                             |
| SauceDemo              | Application under test                       |
| VS Code                | Development environment                      |

## 📁 Project Structure

```
Playwright_Agents/
│
├── .github/
│   ├── agents/
│   │   ├── playwright-test-planner.agent.md
│   │   ├── playwright-test-generator.agent.md
│   │   └── playwright-test-healer.agent.md
│   │
│   └── workflows/
│       ├── copilot-setup-steps.yml
│       └── playwright.yml
│
├── specs/
│   ├── README.md
│   └── sauce-demo-core-user-operations.plan.md
│
├── tests/
│   ├── browse-products-and-add-to-cart.spec.ts
│   ├── checkout-with-required-information-and-complete-purchase.spec.ts
│   ├── login-with-valid-credentials.spec.ts
│   ├── logout-and-reset-application-state.spec.ts
│   ├── seed.spec.ts
│   └── view-cart-and-modify-order.spec.ts
│
├── .playwright-mcp/
├── .gitignore
├── Playwright_agents_guide.md
├── SauceDemo_PRD.md
├── package.json
├── package-lock.json
├── playwright.config.ts
└── README.md
```

## 🤖 Playwright AI Agent Workflow

This project uses three specialized agents:

### 1. Playwright Planner Agent

- Reads and understands application requirements.
- Identifies functional scenarios.
- Creates structured test plans.
- Covers positive and negative test cases.

### 2. Playwright Generator Agent

- Reads the generated test plan.
- Converts scenarios into Playwright TypeScript scripts.
- Creates reusable and maintainable automation tests.
- Follows Playwright testing conventions.

### 3. Playwright Healer Agent

- Analyzes failed test executions.
- Identifies potential locator and assertion issues.
- Suggests corrections to failing automation scripts.
- Helps maintain test stability when UI behavior changes.

## 🧪 Included Test Scenarios

| Test Scenario    | Description                                      |
| ---------------- | ------------------------------------------------ |
| Login            | Validate login using valid credentials           |
| Product browsing | Browse products and add items to cart            |
| Cart management  | View, modify and validate cart contents          |
| Checkout         | Enter required information and complete purchase |
| Logout           | Logout and reset application state               |

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- npm
- Git
- Visual Studio Code
- GitHub Copilot or a compatible environment for the configured AI agent workflow

### Installation

Clone the repository:

```
git clone https://github.com/yashavanthtr/Playwright-MCP.git
```

Navigate to the project directory:

```
cd Playwright-MCP
```

Install dependencies:

```
npm install
```

Install Playwright browsers:

```
npx playwright install
```

## ▶️ Running Tests

Run all tests:

```
npx playwright test
```

Run a specific test:

```
npx playwright test tests/login-with-valid-credentials.spec.ts
```

Run tests in headed mode:

```
npx playwright test --headed
```

Run tests in UI mode:

```
npx playwright test --ui
```

Run tests in debug mode:

```
npx playwright test --debug
```

View the HTML report:

```
npx playwright show-report
```

## 🔄 CI/CD Integration

The repository includes a GitHub Actions workflow:

```
.github/workflows/playwright.yml
```

This workflow is intended to automate Playwright test execution through GitHub Actions.

## 📚 Learning Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test Agents](https://playwright.dev/docs/test-agents)
- [SauceDemo Application](https://www.saucedemo.com)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 📄 License

This project is intended for educational, experimentation, and proof-of-concept purposes.

---

**Built with ❤️ using Playwright + TypeScript + AI Agents.**

