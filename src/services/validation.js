/**
 * Validation Functions
 * Check if entities exist
 */

function checkProveedor(proveedor) {
  const sheetName = getSheetNameFromSettings('proveedores') || 'Proveedores';
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return false;
  const values = sheet.getRange('B2:B1000').getValues().flat().filter(function(value) {
    return value !== '' && value != null;
  });
  return values.indexOf(proveedor) !== -1;
}

function checkTipoOperacion(debe, haber) {
  const sheetName = getSheetNameFromSettings('tiposOperacion') || 'Tipos de operación';
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return false;
  const lastRow = sheet.getLastRow();
  if (lastRow < 2) return false;
  const data = sheet.getRange(2, 1, lastRow - 1, 2).getValues();
  for (let i = 0; i < data.length; i++) {
    if (data[i][0] == debe && data[i][1] == haber) {
      return true;
    }
  }
  return false;
}

function saveProveedor(proveedor) {
  const sheetName = getSheetNameFromSettings('proveedores') || 'Proveedores';
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return;
  const lastRow = sheet.getLastRow();
  sheet.getRange(lastRow + 1, 2).setValue(proveedor);
}

function saveTipoOperacion(nombre, debe, haber, categoria) {
  const sheetName = getSheetNameFromSettings('tiposOperacion') || 'Tipos de operación';
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) {
    throw new Error('No se encontró la hoja "' + sheetName + '".');
  }
  const categoriaValue = categoria ? categoria : '';
  sheet.appendRow([debe, haber, nombre, categoriaValue]);
}

/**
 * Check if a cuenta exists in the Cuentas sheet
 */
function checkCuenta(cuenta) {
  const sheetName = getSheetNameFromSettings('cuentas') || 'Cuentas';
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) return false;
  const values = sheet.getRange('C2:C1000').getValues().flat().filter(function(value) {
    return value !== '' && value != null;
  });
  return values.indexOf(cuenta) !== -1;
}

/**
 * Save a cuenta to the Cuentas sheet (column C)
 */
function saveCuenta(cuenta) {
  const sheetName = getSheetNameFromSettings('cuentas') || 'Cuentas';
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) {
    throw new Error('No se encontró la hoja "' + sheetName + '".');
  }
  const lastRow = sheet.getLastRow();
  sheet.getRange(lastRow + 1, 3).setValue(cuenta);
}

/**
 * Validate and auto-create proveedor, debe, and haber if they don't exist
 */
function validateAndCreateEntities(proveedor, debe, haber) {
  const results = {
    proveedorCreated: false,
    debeCreated: false,
    haberCreated: false,
    errors: []
  };

  try {
    // Convert to strings and check/create proveedor if needed
    var proveedorStr = proveedor ? String(proveedor).trim() : '';
    if (proveedorStr !== '') {
      if (!checkProveedor(proveedorStr)) {
        saveProveedor(proveedorStr);
        results.proveedorCreated = true;
        Logger.log('Proveedor created: ' + proveedorStr);
      }
    }

    // Convert to strings and check/create debe if needed
    var debeStr = debe ? String(debe).trim() : '';
    if (debeStr !== '') {
      if (!checkCuenta(debeStr)) {
        saveCuenta(debeStr);
        results.debeCreated = true;
        Logger.log('Cuenta (Debe) created: ' + debeStr);
      }
    }

    // Convert to strings and check/create haber if needed
    var haberStr = haber ? String(haber).trim() : '';
    if (haberStr !== '') {
      if (!checkCuenta(haberStr)) {
        saveCuenta(haberStr);
        results.haberCreated = true;
        Logger.log('Cuenta (Haber) created: ' + haberStr);
      }
    }

    return results;
  } catch (error) {
    Logger.log('ERROR in validateAndCreateEntities: ' + error.message);
    results.errors.push(error.message);
    throw error;
  }
}

