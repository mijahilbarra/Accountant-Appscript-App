# Architecture Documentation

## Project Overview
This is a Vue 3 application that implements an accounting system integrated with Google Apps Script. The project follows **Atomic Design** principles for component organization and uses a services layer to communicate with the Google Sheets backend.

## Technology Stack
- **Frontend**: Vue 3 (Composition API)
- **Build Tool**: Vite
- **Backend**: Google Apps Script
- **Design Pattern**: Atomic Design

---

## Class Diagram

```mermaid
classDiagram
    %% Entry Point
    class main {
        +createApp()
        +mount()
    }

    %% Root Component
    class App {
        -isLoading: ref~boolean~
        -currentPage: ref~string~
        -proveedores: ref~Array~
        -cuentas: ref~Array~
        -operations: ref~Array~
        -categorias: ref~Array~
        -sheetSettings: ref~Object~
        +toggleSettings()
        +loadProveedores()
        +loadCuentas()
        +loadOperations()
        +loadCategorias()
        +loadSettings()
        +saveSettings()
        +handleCancelSettings()
        +loadData()
    }

    %% Pages
    class AccountsPage {
        +proveedores: Array
        +cuentas: Array
        +operations: Array
        +categorias: Array
        +emit: reload-operations
        +emit: reload-data
    }

    class SettingsPage {
        +sheetSettings: Object
        +emit: save-settings
        +emit: cancel
    }

    %% Organisms
    class AccountForm {
        +proveedores: Array
        +cuentas: Array
        +operations: Array
        +categorias: Array
        -isSaving: ref~boolean~
        -selectedOperation: ref~string~
        -operationTypeSelector: ref~Component~
        -form: reactive~Object~
        -message: reactive~Object~
        -showDebeHaber: computed~boolean~
        +getTodayDate()
        +handleNewOperationSelected()
        +showMessage()
        +clearForm()
        +enviar()
        +emit: reload-operations
        +emit: reload-data
    }
    
    class OperationTypeSelector {
        +operations: Array
        +categorias: Array
        +modelValue: String
        -searchTerm: ref~string~
        -nombreOperacion: ref~string~
        -categoriaOperacion: ref~string~
        -selectedOperation: ref~string~
        -showNewOperationFields: ref~boolean~
        -filteredOperations: computed~Array~
        -groupedOperations: computed~Object~
        +selectOperation()
        +toggleNewOperation()
        +reset()
        +getNewOperationData()
        +emit: update:modelValue
        +emit: new-operation-selected
    }

    %% Molecules
    class AppHeader {
        +appName: String
        +emit: settings-click
        +onSettingsClick()
    }

    class AppFooter {
        +appName: String
        +version: String
    }

    class SettingsForm {
        +sheetSettings: Object
        -localSettings: reactive~Object~
        -message: reactive~Object~
        +getLabel()
        +handleSave()
        +handleCancel()
        +showMessage()
        +emit: save-settings
        +emit: cancel
    }

    %% Atoms
    class ActionButton {
        +label: String
        +disabled: Boolean
        +emit: click
    }

    class InputField {
        +label: String
        +type: String
        +placeholder: String
        +disabled: Boolean
        +options: Array
        +step: String
        +numberModifier: Boolean
        -model: defineModel
        -inputId: computed~String~
        -datalistId: computed~String~
        -hasDatalist: computed~Boolean~
        +handleInput()
    }

    class LoadingSpinner {
        +text: String
    }

    class MessageBox {
        +show: Boolean
        +text: String
        +type: String
    }

    class OperationCard {
        +label: String
        +isSelected: Boolean
        +emit: select
    }

    class TextAreaField {
        +label: String
        +placeholder: String
        +disabled: Boolean
        +rows: Number|String
        -model: defineModel
        -textareaId: computed~String~
    }

    %% Backend Services
    class DataService {
        +getCuentas()
        +getProveedores()
        +getTiposOperacion()
        +getCategorias()
        +getOperationDetailsByName()
    }

    class RecordsService {
        +addRecord()
        +addMultipleRecords()
    }

    class SettingsService {
        +DEFAULT_SHEET_SETTINGS: Object
        +initializeSettingsSheet()
        +getSheetSettings()
        +saveSheetSettings()
        +getSheetNameFromSettings()
    }

    class UIService {
        +onOpen()
        +showSidebar()
    }

    class ValidationService {
        +checkProveedor()
        +checkTipoOperacion()
        +saveProveedor()
        +saveTipoOperacion()
        +checkCuenta()
        +saveCuenta()
        +validateAndCreateEntities()
    }

    %% Relationships
    main --> App: creates and mounts

    App --> AccountsPage: renders (v-if)
    App --> SettingsPage: renders (v-if)
    App --> AppHeader: uses
    App --> AppFooter: uses
    App --> LoadingSpinner: uses

    AccountsPage --> AccountForm: renders

    SettingsPage --> SettingsForm: renders

    AccountForm --> OperationTypeSelector: uses
    AccountForm --> InputField: uses
    AccountForm --> TextAreaField: uses
    AccountForm --> ActionButton: uses
    AccountForm --> MessageBox: uses
    
    OperationTypeSelector --> OperationCard: uses (v-for)
    OperationTypeSelector --> InputField: uses

    SettingsForm --> InputField: uses (v-for)
    SettingsForm --> ActionButton: uses
    SettingsForm --> MessageBox: uses

    %% Backend Service Dependencies
    App ..> DataService: google.script.run
    App ..> SettingsService: google.script.run
    AccountForm ..> RecordsService: google.script.run
    AccountForm ..> ValidationService: google.script.run
    SettingsPage ..> SettingsService: google.script.run

    DataService ..> SettingsService: uses
    RecordsService ..> SettingsService: uses
    RecordsService ..> ValidationService: uses
    RecordsService ..> DataService: uses
    ValidationService ..> SettingsService: uses
```

---

## Architecture Layers

### 1. Presentation Layer (Vue Components)

#### **Atoms** (Basic Building Blocks)
- `ActionButton.vue` - Reusable button component with disabled state
- `InputField.vue` - Input field with datalist support for autocomplete
- `LoadingSpinner.vue` - Loading indicator overlay
- `MessageBox.vue` - Success/Error message display
- `OperationCard.vue` - Selectable card for operation types
- `TextAreaField.vue` - Multi-line text input component

#### **Molecules** (Simple Compositions)
- `AppHeader.vue` - Application header with settings button
- `AppFooter.vue` - Application footer with version info
- `SettingsForm.vue` - Form for configuring sheet names

#### **Organisms** (Complex Components)
- `AccountForm.vue` - Main accounting entry form
- `OperationTypeSelector.vue` - Operation type selection with search and category grouping

#### **Pages** (Route-level Components)
- `AccountsPage.vue` - Main page showing account form
- `SettingsPage.vue` - Settings configuration page

### 2. Application Layer

#### **App.vue** (Root Component)
- State management for the entire application
- Page routing (accounts/settings)
- Data loading orchestration
- Integration with Google Apps Script backend

#### **main.js** (Entry Point)
- Vue application initialization
- App mounting

### 3. Service Layer (Backend)

#### **data.js** - Data Retrieval
- `getCuentas()` - Fetch account names
- `getProveedores()` - Fetch supplier names
- `getTiposOperacion()` - Fetch operation types with debit/credit accounts and categories (sorted by category)
- `getCategorias()` - Fetch unique categories from operation types
- `getOperationDetailsByName()` - Get specific operation details

#### **records.js** - Record Management
- `addRecord()` - Add single accounting record
- `addMultipleRecords()` - Add multiple records for compound operations

#### **settings.js** - Configuration Management
- `initializeSettingsSheet()` - Create settings sheet if not exists
- `getSheetSettings()` - Load configuration from Settings sheet
- `saveSheetSettings()` - Save configuration to Settings sheet
- `getSheetNameFromSettings()` - Get sheet name by key

#### **ui.js** - User Interface Handlers
- `onOpen()` - Initialize menu on spreadsheet open
- `showSidebar()` - Display sidebar interface

#### **validation.js** - Data Validation
- `checkProveedor()` - Verify supplier exists
- `checkTipoOperacion()` - Verify operation type exists
- `checkCuenta()` - Verify account exists
- `saveCuenta()` - Auto-create account
- `saveProveedor()` - Auto-create supplier
- `saveTipoOperacion()` - Save new operation type with optional category
- `validateAndCreateEntities()` - Comprehensive validation with auto-creation

---

## Data Flow

### Loading Data Flow
```
App.vue (onMounted)
  ↓
  ├─→ loadSettings() → google.script.run.getSheetSettings()
  └─→ loadData()
        ├─→ loadProveedores() → google.script.run.getProveedores()
        ├─→ loadCuentas() → google.script.run.getCuentas()
        ├─→ loadOperations() → google.script.run.getTiposOperacion()
        └─→ loadCategorias() → google.script.run.getCategorias()
```

### Saving Record Flow
```
AccountForm.vue (enviar)
  ↓
  ├─→ Existing Operation Selected:
  │     google.script.run.addMultipleRecords()
  │       ↓
  │       ├─→ getOperationDetailsByName()
  │       ├─→ validateAndCreateEntities() (for each detail)
  │       └─→ addRecord() (for each detail)
  │
  └─→ New Operation ("Nuevo"):
        ├─→ google.script.run.checkTipoOperacion()
        ├─→ If not exists:
        │     google.script.run.saveTipoOperacion()
        └─→ google.script.run.addRecord()
              ↓
              validateAndCreateEntities()
                ├─→ checkProveedor() / saveProveedor()
                ├─→ checkCuenta() / saveCuenta() (debe)
                └─→ checkCuenta() / saveCuenta() (haber)
```

### Settings Flow
```
SettingsPage.vue
  ↓
  ├─→ Load: google.script.run.getSheetSettings()
  │           ↓
  │           initializeSettingsSheet()
  │
  └─→ Save: google.script.run.saveSheetSettings()
              ↓
              Settings sheet updated
              ↓
              App.vue reloads all data
```

---

## Component Communication

### Props Down
- Parent components pass data to children via props
- `App.vue` → `AccountsPage` → `AccountForm` (proveedores, cuentas, operations, categorias)
- `App.vue` → `SettingsPage` → `SettingsForm` (sheetSettings)

### Events Up
- Child components emit events to parents
- `AccountForm` → `AccountsPage` → `App.vue` (reload-operations, reload-data)
- `SettingsForm` → `SettingsPage` → `App.vue` (save-settings, cancel)
- `AppHeader` → `App.vue` (settings-click)

### Google Apps Script Bridge
- Frontend uses `google.script.run` for async calls
- `.withSuccessHandler()` for successful responses
- `.withFailureHandler()` for error handling
- All services are server-side functions accessible via this bridge

---

## State Management

### App.vue (Global State)
- `isLoading` - Application loading state
- `currentPage` - Current active page ('accounts' | 'settings')
- `proveedores` - List of suppliers
- `cuentas` - List of accounts
- `operations` - List of operation types with categories
- `categorias` - List of unique categories for operation types
- `sheetSettings` - Sheet name configuration

### AccountForm.vue (Local State)
- `isSaving` - Form submission state
- `selectedOperation` - Currently selected operation type (bound to OperationTypeSelector)
- `operationTypeSelector` - Reference to the OperationTypeSelector component
- `form` - Form data (fecha, descripcion, monto, proveedor, recibo, debe, haber)
- `message` - Message state (show, text, type)

### OperationTypeSelector.vue (Local State)
- `searchTerm` - Search query for filtering operations
- `nombreOperacion` - Name for new operation
- `categoriaOperacion` - Category for new operation
- `selectedOperation` - Currently selected operation
- `showNewOperationFields` - Visibility of new operation input fields
- `filteredOperations` - Computed property that filters operations by search term
- `groupedOperations` - Computed property that groups filtered operations by category

### SettingsForm.vue (Local State)
- `localSettings` - Local copy of settings for editing
- `message` - Message state (show, text, type)

---

## Build & Deployment

### Development
- Source: `/src/` directory (Vue components)
- Build output: `/appscript/` directory (Google Apps Script)
- Vite compiles Vue components into `bundle.js`
- `fromSidebar.html` serves as the entry point for the Google Sheets sidebar

### File Structure
```
src/
├── main.js                 # Vue app entry point
├── App.vue                 # Root component
├── components/
│   ├── atoms/             # Basic UI elements
│   ├── molecules/         # Simple compositions
│   └── organisms/         # Complex components
├── pages/                 # Page-level components
└── services/              # Backend service functions (Apps Script)

appscript/                 # Build output (not edited directly)
├── appsscript.json
├── data.js
├── records.js
├── settings.js
├── ui.js
├── validation.js
└── fromSidebar.html       # HTML entry point with bundled Vue app
```

---

## Design Patterns

### Atomic Design
- **Atoms**: Single-purpose UI elements (buttons, inputs)
- **Molecules**: Simple combinations of atoms (header, footer, forms)
- **Organisms**: Complex, feature-complete components (account form)
- **Pages**: Complete views using organisms and molecules

### Composition API
- Uses Vue 3 Composition API (`<script setup>`)
- Reactive state with `ref()` and `reactive()`
- Computed properties and watchers
- `defineProps()`, `defineEmits()`, `defineModel()` for component interface

### Service Layer Pattern
- Backend logic separated into service modules
- Each service has a single responsibility
- Services communicate with each other as needed
- Google Sheets acts as the database

---

## Features

### Operation Type Categories (v1.0.21)

Operation types can now be organized into categories to improve organization and usability.

**Google Sheets Structure:**
- Column D in "Tipos de operación" sheet stores category names
- Categories are optional (empty values are allowed)

**Frontend Display:**
- Operations are automatically grouped by category in the form
- Categories are displayed as headers above their respective operations
- Operations without a category appear under "Sin categoría" (Without category)
- Operations are sorted alphabetically within each category
- Categories with operations appear first, followed by "Sin categoría"

**Category Creation:**
- When creating a new operation type, users can optionally specify a category
- The category input field shows existing categories as suggestions via datalist
- Categories are reused across multiple operation types
- Duplicate categories are automatically prevented using a Set data structure

**Data Flow:**
1. `getCategorias()` - Loads unique categories from column D
2. `getTiposOperacion()` - Loads operations with their categories, sorted by category
3. `saveTipoOperacion()` - Saves new operation type with optional category to column D
4. `groupedOperations` computed property - Groups operations by category for display

### Operation Type Search (v1.0.22)

A real-time search feature allows users to quickly find operation types.

**Features:**
- Search field with 🔍 icon placeholder above operation type cards
- Filters operations as you type (real-time)
- Searches in both operation names and category names
- Case-insensitive search
- Shows "No se encontraron resultados" message when no matches
- Grouped display is preserved (filtered operations still appear under their categories)
- Search term is cleared when form is reset

**Implementation:**
- `searchTerm` ref - Stores the user's search query
- `filteredOperations` computed - Filters operations based on search term
- `groupedOperations` computed - Groups the filtered results by category
- Search clears automatically after successful form submission

**UI Enhancement (v1.0.23):**
- Operations container has a maximum height of 300px with vertical scrolling
- Custom scrollbar styling for better visual appearance
- Border and padding for clear visual separation
- Prevents the form from becoming too long when there are many operation types

### Operation Type Selector Refactoring (v1.0.24)

The operation type selection UI has been refactored into its own organism component for better code organization.

**New Component: `OperationTypeSelector.vue`**
- Encapsulates all operation type selection logic
- Manages search, filtering, grouping, and new operation creation
- Uses v-model for two-way binding with parent
- Exposes methods via defineExpose for parent interaction

**UI Improvements:**
- "Nuevo" button moved to a "+" icon next to "Tipo de operación" label
- Circular button with hover effects (blue for "add", red for "close")
- Active state when creating new operation
- Cleaner, more intuitive interface

**Toggle Behavior (v1.0.25):**
- "+" button works as a toggle switch
- **Add mode**: Click "+" to show new operation form (icon changes to "close", button turns red)
- **Close mode**: Click "close" to return to operations list (icon changes to "+", button turns blue)
- When closing, automatically selects the first available operation
- Dynamic tooltip: "Crear nuevo tipo de operación" / "Volver a la lista"
- Hides search and operations list when in new operation mode
- Visual feedback: Button color changes (blue → red) to indicate state

**Benefits:**
- Better separation of concerns (Atomic Design principle)
- AccountForm.vue is now simpler and more focused
- Reusable component for operation type selection
- Easier to maintain and test independently

---

## Version
Current Version: **1.0.25**

## Change Log
- **1.0.25**: Added toggle functionality to operation type selector
  - "+" button now works as a toggle between list and new operation form
  - Icon changes dynamically: "add" ↔ "close"
  - Button color changes: blue (add) ↔ red (close)
  - Automatically selects first operation when closing new operation form
  - Dynamic tooltip based on state
  - Search and operations list hidden when in new operation mode
  - Better UX with clear visual feedback
- **1.0.24**: Refactored operation type selection into separate organism component
  - Created new `OperationTypeSelector.vue` organism component
  - Moved "Nuevo" button to "+" icon next to label
  - Simplified AccountForm.vue by extracting operation selection logic
  - Better separation of concerns following Atomic Design
  - Circular blue "+" button with hover and active states
  - Component exposes methods for parent interaction (reset, getNewOperationData)
- **1.0.23**: Added scrollable container for operation types
  - Maximum height of 300px for operations list
  - Vertical scrolling when operations exceed container height
  - Custom styled scrollbar for better UX
  - Border and padding for visual clarity
- **1.0.22**: Added search functionality for operation types
  - Real-time search filter for operation types
  - Searches in both operation names and categories
  - Case-insensitive matching
  - Displays "no results" message when no matches found
  - Preserves grouped display for filtered results
- **1.0.21**: Added category system for operation types (Tipos de Operación)
  - Added column D to Tipos de Operación sheet for categories
  - Implemented category grouping in UI with headers
  - Added category input field when creating new operations
  - Operations now sorted and displayed by category
  - Added getCategorias() backend function
- **1.0.20**: Updated project rules (.cursorrules) with improved wording and documentation update requirements
- **1.0.19**: Created comprehensive architecture documentation with class diagrams

