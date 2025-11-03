<template>
  <div 
    class="operation-card"
    :class="{ selected: isSelected }"
    @click="$emit('select')"
  >
    <slot>{{ label }}</slot>
  </div>
</template>

<script setup>
defineProps({
  label: {
    type: String,
    default: ''
  },
  isSelected: {
    type: Boolean,
    default: false
  }
})

defineEmits(['select'])
</script>

<style scoped>
.operation-card {
  padding: 8px 12px;
  background-color: #f1f3f4;
  border: 1px solid #dadce0;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;
}

.operation-card:hover {
  background-color: #e8eaed;
}

.operation-card.selected {
  background-color: #e8f0fe;
  border-color: #4285f4;
  font-weight: 500;
}
</style>

