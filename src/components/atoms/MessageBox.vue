<template>
  <div v-if="show" :class="['message', type]">
    {{ text }}
  </div>
</template>

<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false
  },
  text: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'success',
    validator: (value) => ['success', 'error'].includes(value)
  }
})
</script>

<style scoped>
.message {
  padding: 12px;
  margin-top: 16px;
  border-radius: 4px;
}

.message.success {
  background-color: #e6f4ea;
  color: #1e8e3e;
  border: 1px solid #1e8e3e;
}

.message.error {
  background-color: #fce8e6;
  color: #c5221f;
  border: 1px solid #c5221f;
}
</style>

