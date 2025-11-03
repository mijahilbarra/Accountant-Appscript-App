<template>
  <div class="input-field">
    <label v-if="label" :for="inputId">{{ label }}</label>
    <input
      :id="inputId"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :list="hasDatalist ? datalistId : undefined"
      :step="step"
      :value="model"
      @input="handleInput"
    />
    <datalist v-if="hasDatalist" :id="datalistId">
      <option v-for="(option, index) in options" :key="index" :value="option"></option>
    </datalist>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label: {
    type: String,
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  placeholder: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  options: {
    type: Array,
    default: () => []
  },
  step: {
    type: String,
    default: ''
  },
  numberModifier: {
    type: Boolean,
    default: false
  }
})

// defineModel creates modelValue prop and update:modelValue emit automatically
const model = defineModel({
  type: [String, Number],
  default: ''
})

// Generate unique ID for input
const inputId = computed(() => {
  return `input-${Math.random().toString(36).substring(2, 9)}`
})

// Generate unique ID for datalist
const datalistId = computed(() => {
  return `datalist-${Math.random().toString(36).substring(2, 9)}`
})

// Check if datalist should be rendered
const hasDatalist = computed(() => {
  return props.options && props.options.length > 0
})

// Handle input value conversion
function handleInput(event) {
  const value = event.target.value
  model.value = props.numberModifier ? parseFloat(value) || 0 : value
}
</script>

<style scoped>
.input-field {
  margin-top: 12px;
}

label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: #202124;
}

input {
  width: 100%;
  padding: 8px;
  border: 1px solid #dadce0;
  border-radius: 4px;
  box-sizing: border-box;
  font-size: 14px;
  transition: border-color 0.2s;
}

input:focus {
  outline: none;
  border-color: #1a73e8;
}

input:disabled {
  background-color: #f1f3f4;
  cursor: not-allowed;
}

input::placeholder {
  color: #80868b;
}
</style>

