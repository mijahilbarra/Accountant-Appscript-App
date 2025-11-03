<template>
  <LoadingSpinner v-if="isLoading" text="Cargando aplicación..." />

  <div v-show="!isLoading">
    <AppHeader 
      app-name="Contabilidad"
      @settings-click="toggleSettings"
    />

    <AccountsPage 
      v-if="currentPage === 'accounts'"
      :proveedores="proveedores"
      :cuentas="cuentas"
      :operations="operations"
      :categorias="categorias"
      @reload-operations="loadOperations"
      @reload-data="loadData"
    />

    <SettingsPage 
      v-if="currentPage === 'settings'"
      :sheet-settings="sheetSettings"
      @save-settings="saveSettings"
      @cancel="handleCancelSettings"
    />
    
    <AppFooter app-name="Perro Suelto Contabilidad" version="1.0.25" />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import LoadingSpinner from './components/atoms/LoadingSpinner.vue'
import AppHeader from './components/molecules/AppHeader.vue'
import AppFooter from './components/molecules/AppFooter.vue'
import AccountsPage from './pages/AccountsPage.vue'
import SettingsPage from './pages/SettingsPage.vue'

// State
const isLoading = ref(true)
const currentPage = ref('accounts')
const proveedores = ref([])
const cuentas = ref([])
const operations = ref([])
const categorias = ref([])
const sheetSettings = ref({
  cuentas: 'Cuentas',
  proveedores: 'Proveedores',
  libroDiario: 'Libro diario',
  tiposOperacion: 'Tipos de operación'
})

// Methods
function toggleSettings() {
  currentPage.value = currentPage.value === 'settings' ? 'accounts' : 'settings'
}

async function loadProveedores() {
  return new Promise((resolve) => {
    google.script.run
      .withSuccessHandler((data) => {
        proveedores.value = data
        resolve()
      })
      .getProveedores()
  })
}

async function loadCuentas() {
  return new Promise((resolve) => {
    google.script.run
      .withSuccessHandler((data) => {
        cuentas.value = data
        resolve()
      })
      .getCuentas()
  })
}

async function loadOperations() {
  return new Promise((resolve) => {
    google.script.run
      .withSuccessHandler((data) => {
        operations.value = data
        resolve()
      })
      .getTiposOperacion()
  })
}

async function loadCategorias() {
  return new Promise((resolve) => {
    google.script.run
      .withSuccessHandler((data) => {
        categorias.value = data
        resolve()
      })
      .getCategorias()
  })
}

async function loadSettings() {
  return new Promise((resolve) => {
    google.script.run
      .withSuccessHandler((data) => {
        if (data && Object.keys(data).length > 0) {
          sheetSettings.value = data
        }
        resolve()
      })
      .withFailureHandler(() => {
        resolve()
      })
      .getSheetSettings()
  })
}

function saveSettings(newSettings) {
  google.script.run
    .withSuccessHandler(() => {
      sheetSettings.value = newSettings
      currentPage.value = 'accounts'
      // Reload data with new settings
      loadData()
    })
    .withFailureHandler((error) => {
      alert('Error al guardar configuración: ' + error.message)
    })
    .saveSheetSettings(newSettings)
}

function handleCancelSettings() {
  currentPage.value = 'accounts'
}

async function loadData() {
  await Promise.all([
    loadProveedores(),
    loadCuentas(),
    loadOperations(),
    loadCategorias()
  ])
}

// Lifecycle
onMounted(async () => {
  await loadSettings()
  await loadData()
  isLoading.value = false
})
</script>

<style>
/* Global styles */
body {
  font-family: 'Roboto', 'Google Sans', Arial, sans-serif;
  margin: 0;
  padding: 16px;
}

#app {
  font-family: 'Roboto', 'Google Sans', Arial, sans-serif;
}
</style>

