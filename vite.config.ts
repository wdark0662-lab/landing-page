import { defineConfig } from 'vite'
import path from 'path'
import { existsSync } from 'fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'

// Plugin to handle figma:asset imports and assets with spaces
const figmaAssetPlugin = () => {
  return {
    name: 'figma-asset-resolver',
    resolveId(id: string, importer?: string) {
      if (id.startsWith('figma:asset/')) {
        // Return a virtual module ID
        return `\0${id}`
      }
      // Handle assets with spaces - resolve to actual file path
      if (id.includes('../assets/') && (id.includes('Screenshot') || id.includes('Slide') || id.includes('image 46'))) {
        const relativePath = id.replace('../assets/', '')
        const assetsPath = path.resolve(__dirname, './src/assets', relativePath)
        if (existsSync(assetsPath)) {
          // Return the absolute path so Vite can process it
          return assetsPath
        }
      }
      return null
    },
    load(id: string) {
      if (id.startsWith('\0figma:asset/')) {
        // Extract the filename from the figma:asset path
        const filename = id.replace('\0figma:asset/', '')
        
        // Try to find the file in assets folder
        const assetsPath = path.resolve(__dirname, './src/assets', filename)
        if (existsSync(assetsPath)) {
          // File exists, return proper import
          return `export default new URL('../assets/${filename}', import.meta.url).href`
        }
        
        // File doesn't exist, return a transparent 1x1 PNG as placeholder
        // This is a base64 encoded transparent PNG
        const transparentPNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
        return `export default '${transparentPNG}'`
      }
      return null
    }
  }
}

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    figmaAssetPlugin(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    host: true,
  },
})
