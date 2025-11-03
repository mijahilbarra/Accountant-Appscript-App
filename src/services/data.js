/**
 * Data Retrieval Functions
 * Get data from different sheets
 */

function getCuentas() {
  Logger.log('=== getCuentas() called ===');
  try {
    const sheetName = getSheetNameFromSettings('cuentas') || 'Cuentas';
    Logger.log('Using sheet name: "' + sheetName + '"');
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + sheetName);
      return [];
    }
    Logger.log('Sheet found, reading data...');
    const data = sheet.getRange('C2:C1000').getValues().flat().filter(function(value) {
      return value !== '' && value !== null;
    });
    Logger.log('Cuentas data retrieved: ' + data.length + ' items');
    return data;
  } catch (error) {
    Logger.log('ERROR in getCuentas: ' + error.message);
    Logger.log('Stack: ' + error.stack);
    return [];
  }
}

function getProveedores() {
  Logger.log('=== getProveedores() called ===');
  try {
    const sheetName = getSheetNameFromSettings('proveedores') || 'Proveedores';
    Logger.log('Using sheet name: "' + sheetName + '"');
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + sheetName);
      return [];
    }
    Logger.log('Sheet found, reading data...');
    const data = sheet.getRange('B2:B1000').getValues().flat().filter(function(value) {
      return value !== '' && value !== null;
    });
    Logger.log('Proveedores data retrieved: ' + data.length + ' items');
    return data;
  } catch (error) {
    Logger.log('ERROR in getProveedores: ' + error.message);
    Logger.log('Stack: ' + error.stack);
    return [];
  }
}

function getTiposOperacion() {
  Logger.log('=== getTiposOperacion() called ===');
  try {
    const sheetName = getSheetNameFromSettings('tiposOperacion') || 'Tipos de operación';
    Logger.log('Using sheet name: "' + sheetName + '"');
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + sheetName);
      return [];
    }
    Logger.log('Sheet found, reading data...');
    const lastRow = sheet.getLastRow();
    Logger.log('Last row: ' + lastRow);
    if (lastRow < 2) {
      Logger.log('No data rows found (lastRow < 2)');
      return [];
    }
    const data = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
    Logger.log('Raw data rows retrieved: ' + data.length);
    const operations = data.filter(function(row) { return row[0] && row[1]; }).map(function(row) {
      const nombre = row[2] ? row[2] : row[0] + ' - ' + row[1];
      const categoria = row[3] ? row[3] : '';
      return { debe: row[0], haber: row[1], nombre: nombre, categoria: categoria };
    });
    
    // Remove duplicates based on nombre
    const uniqueOperations = [];
    const seenNames = {};
    operations.forEach(function(op) {
      if (!seenNames[op.nombre]) {
        seenNames[op.nombre] = true;
        uniqueOperations.push(op);
      }
    });
    
    // Sort by categoria first, then by nombre
    uniqueOperations.sort(function(a, b) {
      if (a.categoria === b.categoria) {
        return a.nombre.localeCompare(b.nombre);
      }
      // Empty categories go last
      if (a.categoria === '') return 1;
      if (b.categoria === '') return -1;
      return a.categoria.localeCompare(b.categoria);
    });
    
    Logger.log('Total unique operations: ' + uniqueOperations.length);
    return uniqueOperations;
  } catch (error) {
    Logger.log('ERROR in getTiposOperacion: ' + error.message);
    Logger.log('Stack: ' + error.stack);
    return [];
  }
}

function getCategorias() {
  Logger.log('=== getCategorias() called ===');
  try {
    const sheetName = getSheetNameFromSettings('tiposOperacion') || 'Tipos de operación';
    Logger.log('Using sheet name: "' + sheetName + '"');
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + sheetName);
      return [];
    }
    Logger.log('Sheet found, reading categories...');
    const lastRow = sheet.getLastRow();
    Logger.log('Last row: ' + lastRow);
    if (lastRow < 2) {
      Logger.log('No data rows found (lastRow < 2)');
      return [];
    }
    const data = sheet.getRange(2, 4, lastRow - 1, 1).getValues();
    Logger.log('Raw category rows retrieved: ' + data.length);
    
    // Use a Set to prevent duplicates
    const categoriasSet = {};
    data.forEach(function(row) {
      const categoria = row[0] ? String(row[0]).trim() : '';
      if (categoria !== '') {
        categoriasSet[categoria] = true;
      }
    });
    
    // Convert to array and sort
    const categorias = Object.keys(categoriasSet).sort();
    
    Logger.log('Total unique categories: ' + categorias.length);
    return categorias;
  } catch (error) {
    Logger.log('ERROR in getCategorias: ' + error.message);
    Logger.log('Stack: ' + error.stack);
    return [];
  }
}

function getOperationDetailsByName(operationName) {
  Logger.log('=== getOperationDetailsByName() called for: "' + operationName + '" ===');
  try {
    const sheetName = getSheetNameFromSettings('tiposOperacion') || 'Tipos de operación';
    Logger.log('Using sheet name: "' + sheetName + '"');
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
    if (!sheet) {
      Logger.log('ERROR: Sheet not found: ' + sheetName);
      return [];
    }
    const lastRow = sheet.getLastRow();
    if (lastRow < 2) {
      Logger.log('No data rows found');
      return [];
    }
    const data = sheet.getRange(2, 1, lastRow - 1, 4).getValues();
    
    // Filter rows that match the operation name
    const matchingRows = [];
    data.forEach(function(row) {
      if (!row[0] || !row[1]) return;
      const nombre = row[2] ? row[2] : row[0] + ' - ' + row[1];
      const categoria = row[3] ? row[3] : '';
      if (nombre === operationName) {
        matchingRows.push({ debe: row[0], haber: row[1], nombre: nombre, categoria: categoria });
      }
    });
    
    Logger.log('Matching rows found: ' + matchingRows.length);
    return matchingRows;
  } catch (error) {
    Logger.log('ERROR in getOperationDetailsByName: ' + error.message);
    Logger.log('Stack: ' + error.stack);
    return [];
  }
}
