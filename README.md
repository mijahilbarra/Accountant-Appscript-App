# Accounts AppScript - Vue Development

This is a Google Apps Script project for accounting/bookkeeping with a Vue.js frontend.

## Project Structure

```
Accounts/
├── src/                    # Vue source code (EDIT HERE)
│   ├── App.vue            # Main Vue component
│   └── main.js            # Vue entry point
├── services/              # Backend services (EDIT HERE)
│   ├── ui.js              # Menu and sidebar functions
│   ├── data.js            # Data retrieval from sheets
│   ├── records.js         # Record management
│   └── validation.js      # Data validation
├── config/                # AppScript config (EDIT HERE)
│   ├── .clasp.json        # Clasp configuration
│   └── appsscript.json    # AppScript settings
├── appscript/             # Deployment folder (AUTO-GENERATED)
│   ├── fromSidebar.html   # Built Vue app
│   ├── ui.js              # Copied from services/
│   ├── data.js            # Copied from services/
│   ├── records.js         # Copied from services/
│   ├── validation.js      # Copied from services/
│   ├── appsscript.json    # AppScript config (copied)
│   └── .clasp.json        # Clasp config (copied)
├── backup/                # Backup of original files
├── build/
│   └── bundle.js          # Build script
├── Code.js                # Legacy file (deprecated, use services/)
├── package.json           # Dependencies
└── vite.config.js         # Vite configuration
```

**Important:** The entire `appscript/` folder is auto-generated. You can delete it and rebuild anytime with `npm run build`.

## Development

### Prerequisites
- Node.js 18+ installed
- clasp CLI installed globally: `npm install -g @google/clasp`
- Authenticated with clasp: `clasp login`

### Setup
```bash
npm install
```

### Development Mode
Run Vite dev server with hot reload:
```bash
npm run dev
```

**Note:** In development mode, `google.script.run` calls won't work since you're not in the AppScript environment. The app will load but API calls will fail. Use this mode for UI/UX development only.

### Build for AppScript
Build the Vue app into a single HTML file for AppScript deployment:
```bash
npm run build
```

This will:
1. Compile Vue components into a single HTML file
2. Inline all CSS and JavaScript
3. Add version comment to HTML
4. Output to `appscript/fromSidebar.html`
5. Copy all `.js` files from `services/` to `appscript/`
6. Copy config files from `config/` to `appscript/`
7. Auto-increment version number in `package.json`

### Full Rebuild (Clean Build)
If you want to regenerate everything from scratch:
```bash
rm -rf appscript && npm run build
```
This completely rebuilds the `appscript/` folder from source files.

### Deploy to AppScript
After building, push to Google Apps Script:
```bash
cd appscript
clasp push
```

Or from the root:
```bash
cd appscript && clasp push && cd ..
```

## Features

- **Date Entry**: Automatically defaults to today's date
- **Provider Management**: Auto-complete from existing providers
- **Account Selection**: Debe/Haber account selection with auto-complete
- **Operation Types**: Predefined operation types or create new ones
- **Multi-record Creation**: Select an operation type to create multiple records at once
- **Form Validation**: Ensures required fields are filled
- **Loading States**: Visual feedback during data loading and saving

## Backend Functions (Code.js)

- `onOpen()`: Creates menu in Google Sheets
- `showSidebar()`: Opens the form sidebar
- `addRecord()`: Adds a single record to "Libro diario" sheet
- `addMultipleRecords()`: Adds multiple records for complex operations
- `getCuentas()`: Gets accounts from "Cuentas" sheet
- `getProveedores()`: Gets providers from "Proveedores" sheet
- `getTiposOperacion()`: Gets operation types
- `checkProveedor()`: Checks if provider exists
- `saveProveedor()`: Saves new provider
- `checkTipoOperacion()`: Checks if operation type exists
- `saveTipoOperacion()`: Saves new operation type
- `getOperationDetailsByName()`: Gets details for an operation

## Version Management

Every build automatically increments the patch version (1.0.X → 1.0.X+1) and updates the HTML comment.

Current version: **1.0.3**

