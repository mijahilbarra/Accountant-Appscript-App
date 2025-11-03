/**
 * Record Management Functions
 * Add and manage accounting records
 */

function addRecord({ fecha = new Date(), descripcion = '', monto = 0, proveedor = '', recibo = '', debe = 0, haber = 0 } = {}, skipValidation = false) {
  // Validate and auto-create entities if they don't exist (unless skipped for batch operations)
  if (!skipValidation) {
    validateAndCreateEntities(proveedor, debe, haber);
  }
  
  const sheetName = getSheetNameFromSettings('libroDiario') || 'Libro diario';
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet) {
    throw new Error('No se encontró la hoja "' + sheetName + '".');
  }
  const lastRow = sheet.getLastRow();
  const nextRow = lastRow + 1;
  sheet.getRange(nextRow, 1, 1, 7).setValues([
    [fecha, descripcion, monto, proveedor, recibo, debe, haber]
  ]);
}

function addMultipleRecords(baseData, operationName) {
  const operationDetails = getOperationDetailsByName(operationName);
  
  if (operationDetails.length === 0) {
    throw new Error('No se encontraron detalles para la operación: ' + operationName);
  }
  
  // Create a record for each operation detail
  operationDetails.forEach(function(detail) {
    // Validate and auto-create entities for each record
    validateAndCreateEntities(baseData.proveedor, detail.debe, detail.haber);
    
    addRecord({
      fecha: baseData.fecha,
      descripcion: baseData.descripcion,
      monto: baseData.monto,
      proveedor: baseData.proveedor,
      recibo: baseData.recibo,
      debe: detail.debe,
      haber: detail.haber
    }, true); // Skip validation since we already did it above
  });
  
  return operationDetails.length; // Return number of records created
}

