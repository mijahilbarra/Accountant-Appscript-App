<template>
  <div class="settings-page">
    <h2>Configuración</h2>
    <SettingsForm 
      :sheet-settings="sheetSettings"
      @save-settings="saveSettings"
      @cancel="handleCancel"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SettingsForm from '../components/molecules/SettingsForm.vue'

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
const sheetSettings = ref(props.sheetSettings)

// Methods
function saveSettings(newSettings) {
  emit('save-settings', newSettings)
}

function handleCancel() {
  emit('cancel')
}
</script>

<style scoped>
.settings-page {
  width: 100%;
  padding: 16px 0;
}

h2 {
  font-size: 20px;
  font-weight: 500;
  color: #202124;
  margin: 0 0 16px 0;
}
</style>

