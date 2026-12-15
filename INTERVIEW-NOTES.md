# Day 1 Interview Notes

## 1. Why Playwright over Selenium?
- Playwright automatically waits for elements to be ready, which reduces flaky tests.
- It supports Chromium, Firefox, and WebKit using a single API and built-in test runner.
- Features like parallel runs, retries, trace viewer, and API mocking come built-in without needing extra plugins.

## 2. What does the Playwright Test runner give you?
- It provides core functions like `test` and `expect` along with built-in fixtures like `page`.
- It supports parallel test execution, automatic retries, and multi-browser projects out of the box.
- It includes built-in debugging and reporting tools like UI mode, traces, and HTML reports.

# Day 2 Interview Notes

## 1. What locator priority do you follow?
- I follow the given priority basd on what a user sees: getByRole, then getByLabel, getByPlaceHolder, getByText and at last getyTestId

## 2. What's the difference between getByRole, getByText, CSS and XPath?
- The locator getByRole matches both the element type and its name
- The locator getBytext matches any element showing that text
- CSS is short to write and much readable and XPath can be used to match to the parent element but its very long and brittle. They depend on the page's internal structure and break when developers change the layout.

## 3. what's the difference between toHaveText and toContainText?
- toHaveText needs a full match 
- toContainText needs to match partially

