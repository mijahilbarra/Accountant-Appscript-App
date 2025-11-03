<template>
  <header class="app-header">
    <h1>{{ appName }}</h1>
    <button class="settings-button" @click="onSettingsClick" title="Configuración">
      <span class="material-icons">settings</span>
    </button>
  </header>
</template>

<script setup>
// Props
defineProps({
  appName: {
    type: String,
    default: 'Elmuki Accounts'
  }
})

// Emits
const emit = defineEmits(['settings-click'])

// Methods
function onSettingsClick() {
  emit('settings-click')
}
</script>

<style scoped>
.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #dadce0;
  margin-bottom: 16px;
}

h1 {
  font-size: 24px;
  font-weight: 500;
  color: #202124;
  margin: 0;
}

.settings-button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.2s;
  color: #5f6368;
}

.settings-button:hover {
  background-color: #f1f3f4;
  color: #202124;
}

.settings-button:active {
  background-color: #e8eaed;
}

.settings-button .material-icons {
  font-size: 20px;
}
</style>

