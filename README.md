Your README content is a good starting point. However, the content currently describes a different OrangeHRM project, while your actual GitHub repository is **Playwright-MCP** and your local project contains authentication, cart management, catalog browsing, checkout validation, and AI agent files.

I recommend updating the README to match your actual project rather than uploading the OrangeHRM documentation as-is.

Here is a polished README you can use as a starting point. I've retained the AI + MCP concepts and adapted the project details to your current folder structure.

# 🎭 Playwright MCP – AI-Powered Test Automation

A Proof of Concept demonstrating AI-powered browser test automation using **Playwright, TypeScript, and Model Context Protocol (MCP)**.

This project explores how AI agents can plan, generate, execute, and heal browser automation tests using natural-language instructions and Playwright tools.

## 🎯 Project Overview

The objective is to combine traditional Playwright automation with AI-powered testing capabilities.

The project demonstrates:

- AI-assisted test planning and generation.
- Browser automation using Playwright and TypeScript.
- Page Object Model (POM) principles.
- Authentication and session validation.
- E-commerce workflows.
- AI-assisted test failure analysis and healing.
- GitHub Actions integration for CI/CD execution.

## 🏗️ Architecture

```
          Natural Language Prompt
                   |
                   v
          Large Language Model
                   |
                   v
              AI Agents
                   |
          +--------+--------+
          |        |        |
        Planner Generator Healer
          |        |        |
          +--------+--------+
                   |
                   v
             MCP Server
                   |
                   v
           Playwright Tools
                   |
                   v
              Browser
                   |
                   v
          Application Testing
```

## 💻 Tech Stack

| Technology     | Purpose                               |
| -------------- | ------------------------------------- |
| Playwright     | Browser automation                    |
| TypeScript     | Programming language                  |
| Node.js        | Runtime environment                   |
| MCP            | AI-to-tool communication              |
| Git & GitHub   | Version control                       |
| GitHub Actions | CI/CD automation                      |
| VS Code        | Development environment               |
| AI Agents      | Test planning, generation and healing |

## 📁 Project Structure

```
Playwright_Agents/
│
├── .github/
│   ├── agents/
│   │   ├── playwright-test-generator.agent.md
│   │   ├── playwright-test-healer.agent.md
│   │   └── playwright-test-planner.agent.md
│   │
│   └── workflows/
│       ├── copilot-setup-steps.yml
│       └── playwright.yml
│
├── .vscode/
│   └── mcp.json
│
├── spec/
│   └── test.plan.md
│
├── specs/
│   └── README.md
│
├── tests/
│   ├── authentication.spec.ts
│   ├── authentication-errors.spec.ts
│   ├── cart-management.spec.ts
│   ├── cart-state.spec.ts
│   ├── catalog-browse.spec.ts
│   ├── catalog-sort.spec.ts
│   ├── checkout-validation.spec.ts
│   ├── logout.spec.ts
│   └── seed.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── Playwright_agents_guide.md
```

## 🤖 AI Agents

The project includes three specialized AI agents.

### 1. Playwright Test Planner

- Understands application requirements.
- Identifies test scenarios.
- Creates structured test plans.
- Covers positive and negative scenarios.

### 2. Playwright Test Generator

- Converts test scenarios into Playwright automation scripts.
- Generates TypeScript test cases.
- Follows existing project conventions.

### 3. Playwright Test Healer

- Analyzes failed test executions.
- Investigates locator and assertion failures.
- Suggests fixes for broken automation scripts.

## 🧪 Test Scenarios

| Test File                     | Description                         |
| ----------------------------- | ----------------------------------- |
| authentication.spec.ts        | Authentication and login validation |
| authentication-errors.spec.ts | Negative authentication scenarios   |
| cart-management.spec.ts       | Shopping cart functionality         |
| cart-state.spec.ts            | Cart state validation               |
| catalog-browse.spec.ts        | Product catalog browsing            |
| catalog-sort.spec.ts          | Product sorting                     |
| checkout-validation.spec.ts   | Checkout validation                 |
| logout.spec.ts                | Logout functionality                |
| seed.spec.ts                  | Test data preparation               |

## 🚀 Getting Started

### Prerequisites

- Node.js (compatible with your Playwright version)
- npm
- Git
- Visual Studio Code
- GitHub Copilot / compatible AI client for MCP workflows

### Installation

Clone the repository:

```
git clone https://github.com/yashavanthtr/Playwright-MCP.git
```

Navigate to the project:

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

### ▶️ Running Tests

Run all tests:

```
npx playwright test
```

Run a specific test:

```
npx playwright test tests/authentication.spec.ts
```

Run tests in headed mode:

```
npx playwright test --headed
```

Run in UI mode:

```
npx playwright test --ui
```

Run in debug mode:

```
npx playwright test --debug
```

View HTML report:

```
npx playwright show-report
```

## 🔄 CI/CD Integration

This project includes a GitHub Actions workflow.

The workflow is designed to execute Playwright tests automatically through GitHub Actions.

Workflow file:

```
.github/workflows/playwright.yml
```

## 🔗 Playwright MCP vs Playwright CLI

| Feature          | Playwright CLI                | Playwright MCP                    |
| ---------------- | ----------------------------- | --------------------------------- |
| Interaction      | Terminal commands and scripts | AI-connected tools                |
| Primary user     | Developer / Tester            | AI agent                          |
| Browser control  | Playwright APIs               | MCP-connected Playwright tools    |
| Test generation  | Manually or AI-assisted       | AI-assisted                       |
| Test execution   | Yes                           | Through connected tools/workflows |
| Natural language | Not native                    | Supported through AI              |
| Best suited for  | Traditional automation        | AI-assisted browser automation    |

## 📚 Learning Resources

- [Playwright Documentation](https://playwright.dev/)
- [Model Context Protocol](https://modelcontextprotocol.io/)
- [GitHub Actions](https://docs.github.com/en/actions)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 📄 License

This project is intended for educational and demonstration purposes.

---

**Built with ❤️ using Playwright + TypeScript + MCP + AI Agents.**
