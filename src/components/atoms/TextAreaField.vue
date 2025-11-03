<template>
  <div class="textarea-field">
    <label v-if="label" :for="textareaId">{{ label }}</label>
    <textarea
      :id="textareaId"
      :placeholder="placeholder"
      :disabled="disabled"
      :rows="rows"
      v-model="model"
    ></textarea>
  </div>
</template>

<script setup>
import { computed } from 'vue'

defineProps({
  label: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  rows: {
    type: [Number, String],
    default: 3
  }
})

// defineModel creates modelValue prop and update:modelValue emit automatically
const model = defineModel({
  type: String,
  default: ''
})

// Generate unique ID for textarea
const textareaId = computed(() => {
  return `textarea-${Math.random().toString(36).substring(2, 9)}`
})
</script>

<style scoped>
.textarea-field {
  margin-top: 12px;
}

label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: #202124;
}

textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #dadce0;
  border-radius: 4px;
  box-sizing: border-box;
  font-size: 14px;
  font-family: inherit;
  resize: vertical;
  transition: border-color 0.2s;
}

textarea:focus {
  outline: none;
  border-color: #1a73e8;
}

textarea:disabled {
  background-color: #f1f3f4;
  cursor: not-allowed;
}

textarea::placeholder {
  color: #80868b;
}
</style>

