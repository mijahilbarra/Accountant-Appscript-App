<template>
  <footer class="app-footer">
    <p>&copy; {{ new Date().getFullYear() }} {{ appName }} - Version {{ version }}</p>
  </footer>
</template>

<script setup>
defineProps({
  appName: {
    type: String,
    default: 'Contabilidad'
  },
  version: {
    type: String,
    default: '1.0.0'
  }
})
</script>

<style scoped>
.app-footer {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #dadce0;
  text-align: center;
}

.app-footer p {
  margin: 0;
  color: #5f6368;
  font-size: 12px;
}
</style>

