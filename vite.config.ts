import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile.ts'
import { validateProfile } from './src/data/validate.ts'

function profileValidation(): Plugin {
  return {
    name: 'profile-validation',
    buildStart() {
      const errors = validateProfile(profile)
      if (errors.length > 0) {
        this.error(`Invalid profile content:\n  - ${errors.join('\n  - ')}`)
      }
    },
  }
}

export default defineConfig({
  // OneDrive sync locks files inside node_modules/.vite, so keep the cache outside the synced folder.
  cacheDir: join(tmpdir(), 'vite-purushottam-profile'),
  plugins: [profileValidation(), react(), tailwindcss()],
})
