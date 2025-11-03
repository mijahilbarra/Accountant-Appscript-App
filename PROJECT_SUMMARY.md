# Elmuki Accounts - Project Summary

## Version: 1.0.09

## Project Overview
Elmuki Accounts is a Google Apps Script-based accounting application built with Vue.js that follows Atomic Design principles. It allows users to manage accounting records, configure sheet settings, and track financial transactions.

## Architecture

### Frontend (Vue.js 3)
```
src/
├── App.vue                    # Main application entry point
├── main.js                    # Vue initialization
├── pages/                     # Full page views
│   ├── AccountsPage.vue      # Main accounting page
│   ├── SettingsPage.vue      # Configuration page
│   └── README.md
└── components/
    ├── atoms/                 # Basic building blocks
    │   ├── ActionButton.vue
    │   ├── InputField.vue
    │   ├── LoadingSpinner.vue
    │   ├── MessageBox.vue
    │   ├── OperationCard.vue
    │   └── TextAreaField.vue
    ├── molecules/             # Simple combinations
    │   ├── AppFooter.vue
    │   ├── AppHeader.vue
    │   └── SettingsForm.vue
    ├── organisms/             # Complex components
    │   └── AccountForm.vue
    └── README.md
```

### Backend (Google Apps Script)
```
appscript/
├── appsscript.json           # Apps Script configuration
├── settings.js               # Settings management
├── data.js                   # Data retrieval functions
├── records.js                # Record management
├── validation.js             # Validation functions
├── ui.js                     # UI and menu functions
└── fromSidebar.html          # Sidebar HTML

Code.js                       # Consolidated backend code
```

## Key Features

### 1. Atomic Design Structure
- **Atoms**: Basic UI components (buttons, inputs, etc.)
- **Molecules**: Simple component groups (header, footer, forms)
- **Organisms**: Complex components (account form)
- **Pages**: Full views (accounts page, settings page)

### 2. Dynamic Sheet Configuration
- Configurable Google Sheets names
- Settings stored in dedicated "Settings" sheet
- Auto-initialization on first run
- Fallback to default values if settings missing

### 3. Page Navigation
- Header with settings icon
- Toggle between Accounts and Settings pages
- State-based routing (no router library needed)

### 4. Settings Management
Users can configure:
- **Cuentas** (Accounts sheet name)
- **Proveedores** (Providers sheet name)
- **Libro diario** (Daily journal sheet name)
- **Tipos de operación** (Operation types sheet name)

### 5. Accounting Features
- Create accounting records
- Manage operation types
- Track debe/haber (debit/credit)
- Provider management
- Account tracking
- Receipt numbering

## Data Flow

### App Initialization
```
1. User opens Google Sheets
2. onOpen() trigger fires
3. Settings sheet created if not exists
4. Frontend loads
5. Load settings from Settings sheet
6. Load data using configured sheet names
7. Display AccountsPage
```

### Settings Update Flow
```
1. User clicks settings icon
2. SettingsPage displays
3. User modifies sheet names
4. Click save
5. Backend updates Settings sheet
6. Frontend reloads data
7. Return to AccountsPage
```

### Record Creation Flow
```
1. User fills form
2. Select operation type or create new
3. Click save
4. Validate data
5. Check if operation exists
6. Save operation if new
7. Create record(s) in Libro diario
8. Show success message
9. Clear form
```

## Google Sheets Structure

### Settings Sheet
| Key | Value |
|-----|-------|
| cuentas | Cuentas |
| proveedores | Proveedores |
| libroDiario | Libro diario |
| tiposOperacion | Tipos de operación |

### Cuentas Sheet
- Column C: Account names

### Proveedores Sheet
- Column B: Provider names

### Libro diario Sheet
| Fecha | Descripción | Monto | Proveedor | Recibo | Debe | Haber |
|-------|-------------|-------|-----------|--------|------|-------|
| ... | ... | ... | ... | ... | ... | ... |

### Tipos de operación Sheet
| Debe | Haber | Nombre |
|------|-------|--------|
| ... | ... | ... |

## Technology Stack

### Frontend
- Vue.js 3 (Composition API)
- Vite (build tool)
- Native CSS (scoped styles)

### Backend
- Google Apps Script
- SpreadsheetApp API
- HtmlService for sidebar

### Deployment
- Google Apps Script Web App
- Embedded in Google Sheets

## Development Setup

### Prerequisites
- Node.js and npm
- Google account
- Access to Google Sheets

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Deployment
1. Build the project
2. Copy built files to Google Apps Script
3. Deploy as web app or use as sidebar

## Project Rules

From `.cursorrules`:
- This is an APPSCRIPT project
- Update version in Footer (1.0.XX) after completing tasks
- Don't create md files unless requested
- Use atomic design methodology

## Version History

### 1.0.09 (Current)
- ✅ Implemented pages structure (Atomic Design)
- ✅ Created Settings page
- ✅ Added AppHeader with settings icon
- ✅ Created SettingsForm molecule
- ✅ Implemented sheet configuration system
- ✅ Auto-initialize Settings sheet on open
- ✅ Updated all backend functions to use configurable sheets

### Previous Versions
- 1.0.08: Last version before pages implementation
- Earlier: Initial development

## File Organization

### Configuration
- `package.json` - NPM dependencies
- `vite.config.js` - Vite configuration
- `.cursorrules` - Project rules
- `appscript/appsscript.json` - Apps Script config

### Documentation
- `README.md` - Main project README
- `IMPLEMENTATION.md` - Implementation details
- `src/components/README.md` - Component structure
- `src/pages/README.md` - Pages documentation

### Source Code
- `src/` - Frontend Vue.js code
- `appscript/` - Backend Google Apps Script
- `Code.js` - Consolidated backend

### Build Output
- `build/` - Compiled JavaScript
- `dist/` - Distribution files

## Best Practices

### Component Development
1. Start with atoms for reusable elements
2. Combine atoms into molecules
3. Build organisms for complex features
4. Create pages for full views
5. Keep components focused and single-purpose

### Backend Development
1. Use getSheetNameFromSettings() for all sheet access
2. Provide fallback values
3. Handle errors gracefully
4. Log important operations
5. Keep functions modular

### Settings Management
1. Never hardcode sheet names
2. Always check if Settings sheet exists
3. Provide sensible defaults
4. Validate user input
5. Handle missing sheets gracefully

## Future Enhancements

### Potential Features
- [ ] Multi-language support
- [ ] Export/import settings
- [ ] Bulk record operations
- [ ] Advanced filtering
- [ ] Report generation
- [ ] User permissions
- [ ] Audit trail
- [ ] Data validation rules
- [ ] Auto-backup system
- [ ] Mobile-responsive design

### Technical Improvements
- [ ] Add TypeScript
- [ ] Implement Vue Router
- [ ] Add state management (Pinia)
- [ ] Unit tests
- [ ] E2E tests
- [ ] CI/CD pipeline
- [ ] Error boundary components
- [ ] Loading states
- [ ] Optimistic UI updates

## Support and Maintenance

### Common Issues
1. **Settings not loading**: Check Settings sheet exists
2. **Data not appearing**: Verify sheet names in settings
3. **Save errors**: Check sheet permissions
4. **UI not updating**: Clear cache and reload

### Debugging
- Check Browser Console for frontend errors
- Check Apps Script logs for backend errors
- Verify sheet names match settings
- Ensure sheets have correct structure

## Contact
For questions or issues, refer to project documentation or create an issue.

---

**Last Updated**: November 2, 2025
**Version**: 1.0.09
**Status**: ✅ Production Ready

