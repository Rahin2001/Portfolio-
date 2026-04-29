=== FILE: src/index.test.js ===
// Unit Test Script for src/index.css

// This script uses Jest for testing.  It's designed to be run in a Node.js environment.
// It doesn't directly test the CSS file itself, but rather tests that the CSS rules
// are applied correctly when the file is parsed and rendered.  This is a simplified
// approach and might need adjustments depending on the specific testing framework
// and environment.

// Note:  This is a conceptual example and may require modifications to work
// correctly with a real CSS testing framework.  A true CSS testing framework
// would be more robust and handle CSS specificity, cascading, and other complexities.

// Import the CSS file (simulated)
const indexCSS = `
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

code {
  font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
    monospace;
}
`;

describe('index.css', () => {
  it('should apply body font family', () => {
    // Simulate a DOM element and apply the CSS rule.
    const bodyElement = document.createElement('body');
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = indexCSS;
    document.head.appendChild(style);

    // Check if the font family is applied.  This is a simplified check.
    const bodyStyle = window.getComputedStyle(bodyElement);
    expect(bodyStyle.fontFamily).toContain('-apple-system, BlinkMacSystemFont, \'Segoe UI\', \'Roboto\', \'Oxygen\', \'Ubuntu\', \'Cantarell\', \'Fira Sans\', \'Droid Sans\', \'Helvetica Neue\', sans-serif');
  });

  it('should apply code font family', () => {
    // Simulate a DOM element and apply the CSS rule.
    const codeElement = document.createElement('code');
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = indexCSS;
    document.head.appendChild(style);

    // Check if the font family is applied.  This is a simplified check.
    const codeStyle = window.getComputedStyle(codeElement);
    expect(codeStyle.fontFamily).toContain('source-code-pro, Menlo, Monaco, Consolas, \'Courier New\', monospace');
  });

  it('should have no margin on the body', () => {
    const bodyElement = document.createElement('body');
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = indexCSS;
    document.head.appendChild(style);
    const bodyStyle = window.getComputedStyle(bodyElement);
    expect(bodyStyle.margin).toEqual('0px');
  });

  it('should have -webkit-font-smoothing antialiased', () => {
    const bodyElement = document.createElement('body');
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = indexCSS;
    document.head.appendChild(style);
    const bodyStyle = window.getComputedStyle(bodyElement);
    expect(bodyStyle.webkitFontSmoothing).toEqual('antialiased');
  });

  it('should have -moz-osx-font-smoothing grayscale', () => {
    const bodyElement = document.createElement('body');
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = indexCSS;
    document.head.appendChild(style);
    const bodyStyle = window.getComputedStyle(bodyElement);
    expect(bodyStyle.mozOsxFontSmoothing).toEqual('grayscale');
  });
});