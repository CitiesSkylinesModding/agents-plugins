import agnostic from '@toverux/blanc-hopital/oxlint/agnostic';
import all from '@toverux/blanc-hopital/oxlint/all';
import { defineConfig } from 'oxlint';

// oxlint-disable-next-line import/no-default-export - oxlint interface
export default defineConfig({
  extends: [all, agnostic],
  // .agents/hooks is synced verbatim from another repo and lives outside the tsconfig program, so
  // type-aware rules only see `error` types there, and fixing them in place would break the next
  // sync. .claude holds symlinks into linted trees and the full checkouts of agent worktrees, both
  // outside the program too.
  ignorePatterns: ['dist', '.agents/hooks', '.claude'],
  rules: {
    // The server is Node/Bun-only (page-context code is kept self-contained by design and cannot
    // import anything anyway), so Node builtins are fine.
    'import/no-nodejs-modules': 'off',
    // This codebase is a polling CDP client: poll loops and single-WebSocket command sequencing
    // await in loops by design; Promise.all would be wrong there.
    'no-await-in-loop': 'off',
    // Promisifying event-based APIs (WebSocket open, CDP request/response correlation) requires the
    // Promise constructor.
    'promise/avoid-new': 'off',
    // Cohtml does not support those DOM APIs.
    'unicorn/prefer-dom-node-append': 'off',
    'unicorn/prefer-dom-node-dataset': 'off',
    'unicorn/prefer-dom-node-remove': 'off',
    'unicorn/prefer-dom-node-text-content': 'off',
    'unicorn/prefer-modern-dom-apis': 'off',
    // The formatter, oxfmt, lowercases hex digits and the rule wants them uppercase. Drop this once
    // @toverux/blanc-hopital turns the rule off in its agnostic preset.
    'unicorn/number-literal-case': 'off'
  },
  overrides: [
    {
      files: [
        'plugins/coherent-gameface/mcp/src/config.ts',
        'plugins/cs2-modding/mcp/src/config.ts'
      ],
      rules: {
        // Config.ts is the designated env boundary; everything else must go through it.
        'node/no-process-env': 'off'
      }
    },
    {
      files: ['**/tests/*.test.ts', 'plugins/cs2-modding/mcp/tests/*.ts'],
      rules: {
        // A fixture is the test: its numbers, its short property names and its stub functions are
        // what the assertion reads, and naming each one would say the same thing twice.
        'func-name-matching': 'off',
        'id-length': 'off',
        'no-empty-function': 'off',
        'no-magic-numbers': 'off'
      }
    }
  ]
});
