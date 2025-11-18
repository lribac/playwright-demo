# Playwright Demo

A demonstration project showcasing end-to-end testing with Playwright across multiple browsers.

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd playwright-demo
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## Running Tests

### Run all tests
```bash
npx playwright test
```

### Run tests in headed mode
```bash
npx playwright test --headed
```

### Run tests in a specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### Run a specific test file
```bash
npx playwright test tests/example.spec.js
```

## Test Reports

### View HTML report
```bash
npx playwright show-report
```

### View trace files
```bash
npx playwright show-trace test-results/[test-name]/trace.zip
```

## Project Structure

```
playwright-demo/
├── tests/                     # Test files
│   ├── example.spec.js       # Basic Playwright website tests
│   └── iframe-example.spec.js # iframe interaction tests
├── tests-examples/           # Additional example tests
│   └── demo-todo-app.spec.js # Todo app demo tests
├── playwright.config.js      # Playwright configuration
├── custom-reporter.js        # Custom test reporter
├── test.sh                   # Test execution script
├── results/                  # JUnit XML test results
├── test-results/            # Test artifacts (traces, screenshots)
├── playwright-report/       # HTML test reports
└── html-results/           # Additional HTML results
```

## Configuration

The project is configured to:
- Run tests across Chromium, Firefox, and WebKit browsers
- Generate JUnit XML reports in `results/test-results.xml`
- Create HTML reports with trace viewer
- Capture traces on test failures
- Run in non-headless mode by default

## Test Features

- Cross-browser testing (Chrome, Firefox, Safari)
- Trace collection for debugging failed tests
- Parallel test execution
- CI/CD ready configuration
- Multiple report formats (HTML, JUnit XML)

## CI/CD Integration

The configuration includes CI-specific settings:
- Retry failed tests 2 times on CI
- Run tests sequentially on CI
- Fail build if `test.only` is found

## Debugging

1. **Trace Viewer**: Use `npx playwright show-trace` to debug failed tests
2. **Headed Mode**: Run with `--headed` flag to see browser actions
3. **Debug Mode**: Use `npx playwright test --debug` for step-by-step debugging

## Resources

- [Playwright Documentation](https://playwright.dev/)
- [Playwright Test API](https://playwright.dev/docs/api/class-test)
- [Trace Viewer Guide](https://playwright.dev/docs/trace-viewer)