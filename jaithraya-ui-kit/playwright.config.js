import { defineConfig } from '@playwright/test'

// Serves the main Jaithraya site (the parent folder) and runs the tests against it.
export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:8790' },
  webServer: { command: 'python3 -m http.server 8790 --directory ..', url: 'http://127.0.0.1:8790/index.html', reuseExistingServer: true },
})
