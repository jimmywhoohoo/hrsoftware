import path from 'node:path'
import { defineConfig } from 'prisma/config'
import { configDotenv } from 'dotenv'

configDotenv({ path: path.resolve(process.cwd(), '.env.local') })

export default defineConfig({
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL!,
  },
})
