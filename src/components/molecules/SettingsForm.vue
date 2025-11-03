<template>
  <div class="settings-form">
    <p class="description">
      Configure los nombres de las hojas que utiliza la aplicación. Estos nombres deben coincidir con las hojas en su Google Sheets.
    </p>

    <div class="settings-list">
      <InputField
        v-for="(value, key) in localSettings"
        :key="key"
        v-model="localSettings[key]"
        :label="getLabel(key)"
        :placeholder="value"
      />
    </div>

    <div class="button-group">
      <ActionButton @click="handleSave">
        Guardar Configuración
      </ActionButton>
      <ActionButton @click="handleCancel" style="background-color: #5f6368;">
        Cancelar
      </ActionButton>
    </div>

    <MessageBox
      :show="message.show"
      :text="message.text"
      :type="message.type"
    />
  </div>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import InputField from '../atoms/InputField.vue'
import ActionButton from '../atoms/ActionButton.vue'
import MessageBox from '../atoms/MessageBox.vue'

// Props
const props = defineProps({
  sheetSettings: {
    type: Object,
    default: () => ({})
  }
})

// Emits
const emit = defineEmits(['save-settings', 'cancel'])

// State
const localSettings = reactive({ ...props.sheetSettings })

const message = reactive({
  show: false,
  text: '',
  type: 'success'
})

// Watch for changes in props
watch(() => props.sheetSettings, (newSettings) => {
  Object.assign(localSettings, newSettings)
}, { deep: true })

// Methods
function getLabel(key) {
  const labels = {
    'cuentas': 'Hoja de Cuentas',
    'proveedores': 'Hoja de Proveedores',
    'libroDiario': 'Hoja de Libro Diario',
    'tiposOperacion': 'Hoja de Tipos de Operación'
  }
  return labels[key] || key
}

function handleSave() {
  emit('save-settings', { ...localSettings })
}

function handleCancel() {
  Object.assign(localSettings, props.sheetSettings)
  emit('cancel')
}

function showMessage(text, type = 'success') {
  message.text = text
  message.type = type
  message.show = true
  setTimeout(() => {
    message.show = false
  }, 3000)
}

// Expose for parent
defineExpose({
  showMessage
})
</script>

<style scoped>
.settings-form {
  width: 100%;
}

.description {
  color: #5f6368;
  font-size: 14px;
  margin-bottom: 16px;
  line-height: 1.5;
}

.settings-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 16px;
}

.button-group {
  display: flex;
  gap: 8px;
  flex-direction: column;
}
</style>

