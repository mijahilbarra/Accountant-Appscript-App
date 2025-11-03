<template>
  <div id="formContent">
    <InputField
      v-model="form.fecha"
      type="date"
      label="Fecha"
      placeholder="Fecha"
    />

    <TextAreaField
      v-model="form.descripcion"
      label="Descripción"
      placeholder="Descripción"
      :rows="3"
    />

    <InputField
      v-model="form.monto"
      type="number"
      label="Monto"
      placeholder="Monto"
      step="0.01"
      number-modifier
    />

    <InputField
      v-model="form.proveedor"
      label="Proveedor"
      placeholder="Proveedor"
      :options="proveedores"
    />

    <InputField
      v-model="form.recibo"
      label="N° Recibo"
      placeholder="N° Recibo"
    />

    <OperationTypeSelector
      ref="operationTypeSelector"
      v-model="selectedOperation"
      :operations="operations"
      :categorias="categorias"
      @new-operation-selected="handleNewOperationSelected"
    />

    <div id="debeHaberContainer" v-show="showDebeHaber">
      <InputField
        v-model="form.debe"
        label="Debe"
        placeholder="Debe"
        :options="cuentas"
      />

      <InputField
        v-model="form.haber"
        label="Haber"
        placeholder="Haber"
        :options="cuentas"
      />
    </div>

    <ActionButton
      id="guardarBtn"
      :disabled="isSaving"
      @click="enviar"
    >
      {{ isSaving ? 'Guardando...' : 'Guardar' }}
    </ActionButton>

    <MessageBox
      :show="message.show"
      :text="message.text"
      :type="message.type"
    />
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import ActionButton from '../atoms/ActionButton.vue'
import MessageBox from '../atoms/MessageBox.vue'
import InputField from '../atoms/InputField.vue'
import TextAreaField from '../atoms/TextAreaField.vue'
import OperationTypeSelector from '../organisms/OperationTypeSelector.vue'

// Props
const props = defineProps({
  proveedores: {
    type: Array,
    default: () => []
  },
  cuentas: {
    type: Array,
    default: () => []
  },
  operations: {
    type: Array,
    default: () => []
  },
  categorias: {
    type: Array,
    default: () => []
  }
})

// Emits
const emit = defineEmits(['reload-operations', 'reload-data'])

// State
const isSaving = ref(false)
const selectedOperation = ref(null)
const operationTypeSelector = ref(null)

const form = reactive({
  fecha: getTodayDate(),
  descripcion: '',
  monto: 0,
  proveedor: '',
  recibo: '',
  debe: '',
  haber: ''
})

const message = reactive({
  show: false,
  text: '',
  type: 'success'
})

// Computed
const showDebeHaber = computed(() => {
  return selectedOperation.value === null
})

// Methods
function getTodayDate() {
  const today = new Date()
  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function handleNewOperationSelected() {
  form.debe = ''
  form.haber = ''
}

function showMessage(text, type = 'success') {
  message.text = text
  message.type = type
  message.show = true
  setTimeout(() => {
    message.show = false
  }, 5000)
}

function clearForm() {
  form.fecha = getTodayDate()
  form.descripcion = ''
  form.monto = 0
  form.proveedor = ''
  form.recibo = ''
  form.debe = ''
  form.haber = ''
  
  if (operationTypeSelector.value) {
    operationTypeSelector.value.reset()
  }
}

function enviar() {
  isSaving.value = true

  const data = {
    fecha: form.fecha,
    descripcion: form.descripcion,
    monto: form.monto || 0,
    proveedor: form.proveedor,
    recibo: form.recibo,
    debe: form.debe,
    haber: form.haber
  }

  // Check if an existing operation was selected
  if (selectedOperation.value) {
    google.script.run
      .withSuccessHandler((count) => {
        isSaving.value = false
        showMessage(`Se crearon ${count} registro(s) exitosamente`, 'success')
        emit('reload-data')
        clearForm()
      })
      .withFailureHandler((error) => {
        isSaving.value = false
        showMessage(`Error: ${error.message}`, 'error')
      })
      .addMultipleRecords(data, selectedOperation.value)
    return
  }

  // Handle "Nuevo" operation
  const debeVal = data.debe
  const haberVal = data.haber

  if (!debeVal || !haberVal) {
    isSaving.value = false
    showMessage('Debe y Haber son requeridos para una nueva operación.', 'error')
    return
  }

  // Get new operation data from selector component
  const newOperationData = operationTypeSelector.value.getNewOperationData()
  const nombre = newOperationData.nombre.trim()
  const categoria = newOperationData.categoria
  
  if (!nombre) {
    isSaving.value = false
    showMessage('Debe proporcionar un nombre para la operación.', 'error')
    return
  }

  google.script.run
    .withSuccessHandler((exists) => {
      if (!exists) {
        // Tipo de operación doesn't exist - Save new tipo de operación first
        google.script.run
          .withSuccessHandler(() => {
            // Then save the record
            google.script.run
              .withSuccessHandler(() => {
                isSaving.value = false
                showMessage('Registro guardado exitosamente', 'success')
                emit('reload-operations')
                emit('reload-data')
                clearForm()
              })
              .withFailureHandler((error) => {
                isSaving.value = false
                showMessage(`Error: ${error.message}`, 'error')
              })
              .addRecord(data)
          })
          .withFailureHandler((error) => {
            isSaving.value = false
            showMessage(`Error: ${error.message}`, 'error')
          })
          .saveTipoOperacion(nombre, debeVal, haberVal, categoria)
      } else {
        // Tipo exists - just save the record
        google.script.run
          .withSuccessHandler(() => {
            isSaving.value = false
            showMessage('Registro guardado exitosamente', 'success')
            emit('reload-data')
            clearForm()
          })
          .withFailureHandler((error) => {
            isSaving.value = false
            showMessage(`Error: ${error.message}`, 'error')
          })
          .addRecord(data)
      }
    })
    .withFailureHandler((error) => {
      isSaving.value = false
      showMessage(`Error: ${error.message}`, 'error')
    })
    .checkTipoOperacion(debeVal, haberVal)
}
</script>

<style scoped>
#debeHaberContainer {
  margin-top: 12px;
}
</style>

