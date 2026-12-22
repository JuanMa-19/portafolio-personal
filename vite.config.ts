import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              debugName: 'vendor-split',
              name(moduleId) {
                if (
                  moduleId.includes('framer-motion') ||
                  moduleId.includes('motion-dom') ||
                  moduleId.includes('motion-utils')
                ) {
                  return 'vendor-motion'
                }
                if (
                  moduleId.includes('react-icons') ||
                  moduleId.includes('lucide-react')
                ) {
                  return 'vendor-icons'
                }
                if (
                  moduleId.includes('node_modules/react/') ||
                  moduleId.includes('node_modules\\react\\') ||
                  moduleId.includes('node_modules/react-dom/') ||
                  moduleId.includes('node_modules\\react-dom\\')
                ) {
                  return 'vendor-react'
                }
                return null
              },
            },
          ],
        },
      },
    },
  },
})
