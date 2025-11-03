/**
 * Settings Management Functions
 * Handle Settings sheet creation and management
 */

// Default sheet names configuration
var DEFAULT_SHEET_SETTINGS = {
  cuentas: 'Cuentas',
  proveedores: 'Proveedores',
  libroDiario: 'Libro diario',
  tiposOperacion: 'Tipos de operación'
};

/**
 * Initialize Settings sheet if it doesn't exist
 */
function initializeSettingsSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var settingsSheet = ss.getSheetByName('Settings');
  
  if (!settingsSheet) {
    // Create Settings sheet
    settingsSheet = ss.insertSheet('Settings');
    
    // Add headers
    settingsSheet.getRange('A1').setValue('Key');
    settingsSheet.getRange('B1').setValue('Value');
    
    // Add default settings
    var row = 2;
    for (var key in DEFAULT_SHEET_SETTINGS) {
      settingsSheet.getRange('A' + row).setValue(key);
      settingsSheet.getRange('B' + row).setValue(DEFAULT_SHEET_SETTINGS[key]);
      row++;
    }
    
    // Format headers
    settingsSheet.getRange('A1:B1').setFontWeight('bold');
    settingsSheet.setColumnWidth(1, 200);
    settingsSheet.setColumnWidth(2, 250);
    
    Logger.log('Settings sheet initialized with default values');
  }
  
  return settingsSheet;
}

/**
 * Get sheet settings from Settings sheet
 * Always reads from the Settings sheet - defaults are only used during initialization
 */
function getSheetSettings() {
  try {
    var settingsSheet = initializeSettingsSheet();
    var lastRow = settingsSheet.getLastRow();
    
    if (lastRow < 2) {
      Logger.log('No settings data found in Settings sheet');
      return {};
    }
    
    var data = settingsSheet.getRange('A2:B' + lastRow).getValues();
    var settings = {};
    
    for (var i = 0; i < data.length; i++) {
      if (data[i][0] && data[i][1]) {
        settings[data[i][0]] = data[i][1];
      }
    }
    
    Logger.log('Loaded settings: ' + JSON.stringify(settings));
    return settings;
  } catch (error) {
    Logger.log('Error loading settings: ' + error.message);
    return {};
  }
}

/**
 * Save sheet settings to Settings sheet
 */
function saveSheetSettings(newSettings) {
  var settingsSheet = initializeSettingsSheet();
  
  // Clear existing data (except headers)
  var lastRow = settingsSheet.getLastRow();
  if (lastRow > 1) {
    settingsSheet.getRange('A2:B' + lastRow).clearContent();
  }
  
  // Add new settings
  var row = 2;
  for (var key in newSettings) {
    settingsSheet.getRange('A' + row).setValue(key);
    settingsSheet.getRange('B' + row).setValue(newSettings[key]);
    row++;
  }
  
  Logger.log('Settings saved successfully');
  return true;
}

/**
 * Get sheet name from settings by key
 * Reads from Settings sheet if it exists, otherwise uses defaults
 */
function getSheetNameFromSettings(key) {
  try {
    // Ensure Settings sheet exists
    initializeSettingsSheet();
    
    // Get current settings from the Settings sheet
    var settings = getSheetSettings();
    
    // If settings exist, use them; otherwise use default
    var sheetName = settings[key] || DEFAULT_SHEET_SETTINGS[key];
    
    Logger.log('Getting sheet name for "' + key + '": "' + sheetName + '"');
    return sheetName;
  } catch (error) {
    Logger.log('Error getting sheet name for key "' + key + '": ' + error.message);
    // Only fall back to defaults if there's an error
    return DEFAULT_SHEET_SETTINGS[key] || null;
  }
}

