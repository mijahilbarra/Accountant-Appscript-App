import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import readline from 'readline'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const distPath = path.join(__dirname, '../dist/index.html')
const outputPath = path.join(__dirname, '../appscript/fromSidebar.html')
const servicesDir = path.join(__dirname, '../src/services')
const packagePath = path.join(__dirname, '../package.json')
const claspConfigSource = path.join(__dirname, '../config/.clasp.json')
const claspConfigOutput = path.join(__dirname, '../appscript/.clasp.json')
const appsscriptConfigSource = path.join(__dirname, '../config/appsscript.json')
const appsscriptConfigOutput = path.join(__dirname, '../appscript/appsscript.json')

// Read the built file
let html = fs.readFileSync(distPath, 'utf-8')

// Read package.json to get current version
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf-8'))
const version = packageJson.version

// Add version comment at the top
html = html.replace(
  '<head>',
  `<head>\n  <!-- Version ${version} -->`
)

// Ensure base target="_top" for AppScript
if (!html.includes('target="_top"')) {
  html = html.replace(
    '<base',
    '<base target="_top"'
  )
} else if (!html.includes('<base')) {
  html = html.replace(
    '<head>',
    '<head>\n  <base target="_top">'
  )
}

// Ensure appscript directory exists
const appscriptDir = path.join(__dirname, '../appscript')
if (!fs.existsSync(appscriptDir)) {
  fs.mkdirSync(appscriptDir, { recursive: true })
}

// Write to appscript/fromSidebar.html
fs.writeFileSync(outputPath, html)

// Copy all .js files from services/ to appscript/
const serviceFiles = fs.readdirSync(servicesDir).filter(file => file.endsWith('.js'))
let copiedFiles = []
serviceFiles.forEach(file => {
  const source = path.join(servicesDir, file)
  const destination = path.join(appscriptDir, file)
  fs.copyFileSync(source, destination)
  copiedFiles.push(file)
})

// Script IDs configuration
const scriptIds = {
  dev: '1ofO0CRdFnPMBEq9xlf-5fzbSTfXCMcoiHpMddbioV2Pak0qYkdlsgwWA',
  'perro-suelto': '1T29v77iJeXUwIexw_MCKFKHzRte78Mvtf2cKC2X8Q0SteoPFNQzHYbWO',
  'elmuki': '1NMSotDV2Zj5y8O0-TUXHl1UYfx8ZnUmUvzBeKQD5RIReFje508Ubt7mm'
}

// Function to prompt user for environment
function promptEnvironment() {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    })

    rl.question('Select the environment [dev, perro-suelto, elmuki]: (dev) ', (answer) => {
      rl.close()
      const env = answer.trim() || 'dev'
      resolve(env)
    })
  })
}

// Function to display environment info
function displayEnvironment(scriptId) {
  if (scriptId === scriptIds.dev) {
    console.log('🔧 Environment: DEVELOPMENT')
  } else if (scriptId === scriptIds['perro-suelto']) {
    console.log('🚀 Environment: PRODUCTION (Perro Suelto)')
  } else if (scriptId === scriptIds['elmuki']) {
    console.log('🚀 Environment: PRODUCTION (Elmuki)')
  } else {
    console.log(`🎯 Custom ScriptId: ${scriptId}`)
  }
}

// Main async function
async function build() {
  // Get environment from SCRIPTID env var or prompt user
  let environment = process.env.SCRIPTID
  
  if (!environment) {
    console.log('')
    environment = await promptEnvironment()
  }
  
  // Get scriptId
  const scriptId = scriptIds[environment] || scriptIds.dev
  
  // Copy and modify .clasp.json
  const claspConfig = JSON.parse(fs.readFileSync(claspConfigSource, 'utf-8'))
  claspConfig.scriptId = scriptId
  
  fs.writeFileSync(claspConfigOutput, JSON.stringify(claspConfig, null, 2) + '\n')
  fs.copyFileSync(appsscriptConfigSource, appsscriptConfigOutput)
  
  // Display results
  console.log('')
  displayEnvironment(scriptId)
  console.log('✅ Build complete!')
  console.log(`📦 Version: ${version}`)
  console.log(`📄 Output: appscript/fromSidebar.html`)
  console.log(`📄 Copied ${copiedFiles.length} service files:`)
  copiedFiles.forEach(file => console.log(`   - appscript/${file}`))
  console.log(`📄 Output: appscript/.clasp.json`)
  console.log(`📄 Output: appscript/appsscript.json`)
  
  // Auto-increment patch version for next build
  const versionParts = version.split('.')
  versionParts[2] = parseInt(versionParts[2]) + 1
  packageJson.version = versionParts.join('.')
  fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n')
  
  console.log(`🔢 Next version: ${packageJson.version}`)
  console.log('')
}

// Run build
build().catch(error => {
  console.error('❌ Build failed:', error)
  process.exit(1)
})

