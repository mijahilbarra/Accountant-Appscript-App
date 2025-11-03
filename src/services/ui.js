/**
 * Menu and UI Functions
 * Handles the Google Sheets menu and sidebar
 */

function onOpen() {
  // Initialize Settings sheet if it doesn't exist
  initializeSettingsSheet();
  
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Contabilidad')
    .addItem('Nuevo registro', 'showSidebar')
    .addToUi();
}

function showSidebar() {
  const html = HtmlService.createHtmlOutputFromFile('fromSidebar.html')
    .setTitle('Agregar Registro');
  SpreadsheetApp.getUi().showSidebar(html);
}

