// Live coding settings. Plain data and helpers only, so both the server and the browser can import this file.

export const MAX_CODE_CHARS = 12000;

// The four languages users can code in. `tab` is the indent width used by the editor.
export const CODE_LANGUAGES = {
  java: { label: 'Java', tab: 4, comment: '//' },
  python: { label: 'Python', tab: 4, comment: '#' },
  javascript: { label: 'JavaScript', tab: 2, comment: '//' },
  cpp: { label: 'C++', tab: 4, comment: '//' },
};
export const CODE_LANGUAGE_KEYS = Object.keys(CODE_LANGUAGES);
export const DEFAULT_CODE_LANGUAGE = 'python';

const oneLine = (s) => String(s ?? '').replace(/[\r\n\u2028\u2029]+/g, ' ').trim().slice(0, 140);

/** The empty file shown in the editor. `hint` is the function the problem asks for, in plain words. */
export function starterFor(language, hint = '') {
  const h = oneLine(hint);
  const note = h ? `Implement: ${h}` : 'Write your solution here';
  switch (language) {
    case 'java':
      return `import java.util.*;\n\npublic class Main {\n    // ${note}\n\n    public static void main(String[] args) {\n        // Try your solution on a few inputs here\n    }\n}\n`;
    case 'javascript':
      return `// ${note}\n\n\n// Try your solution on a few inputs here\n`;
    case 'cpp':
      return `#include <bits/stdc++.h>\nusing namespace std;\n\n// ${note}\n\nint main() {\n    // Try your solution on a few inputs here\n    return 0;\n}\n`;
    case 'python':
    default:
      return `# ${note}\n\n\n# Try your solution on a few inputs here\n`;
  }
}