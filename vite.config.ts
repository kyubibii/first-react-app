import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  // During dev, instruct the browser not to cache responses to avoid stale pages
  server: {
    headers: {
      'Cache-Control': 'no-store',
    },
  },
})
