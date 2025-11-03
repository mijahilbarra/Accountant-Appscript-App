<template>
  <div class="operation-type-selector">
    <div class="header-row">
      <label>Tipo de operación</label>
      <button 
        type="button" 
        class="add-button" 
        :class="{ 'active': showNewOperationFields }"
        @click="toggleNewOperation"
        :title="showNewOperationFields ? 'Volver a la lista' : 'Crear nuevo tipo de operación'"
      >
        <span class="material-symbols-outlined">{{ showNewOperationFields ? 'close' : 'add' }}</span>
      </button>
    </div>
    
    <div v-if="!showNewOperationFields">
      <div class="search-container">
        <InputField
          v-model="searchTerm"
          label=""
          placeholder="🔍 Buscar tipo de operación..."
        />
      </div>

      <div class="operations-container">
        <div v-if="Object.keys(groupedOperations).length === 0 && searchTerm" class="no-results">
          No se encontraron resultados para "{{ searchTerm }}"
        </div>
        
        <div v-for="(group, categoria) in groupedOperations" :key="categoria" class="operation-group">
          <div class="category-header">{{ categoria }}</div>
          <div class="operations">
            <OperationCard
              v-for="op in group" 
              :key="op.nombre"
              :label="op.nombre"
              :is-selected="selectedOperation === op.nombre"
              @select="selectOperation(op.nombre)"
            />
          </div>
        </div>
      </div>
    </div>

    <div v-if="showNewOperationFields" class="new-operation-fields">
      <InputField
        v-model="nombreOperacion"
        label="Nombre de la operación"
        placeholder="Ej: Compra de mercadería"
      />
      
      <InputField
        v-model="categoriaOperacion"
        label="Categoría"
        placeholder="Ej: Ventas"
        :options="categorias"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import OperationCard from '../atoms/OperationCard.vue'
import InputField from '../atoms/InputField.vue'

// Props
const props = defineProps({
  operations: {
    type: Array,
    default: () => []
  },
  categorias: {
    type: Array,
    default: () => []
  },
  modelValue: {
    type: String,
    default: null
  }
})

// Emits
const emit = defineEmits(['update:modelValue', 'new-operation-selected'])

// State
const searchTerm = ref('')
const nombreOperacion = ref('')
const categoriaOperacion = ref('')
const selectedOperation = ref(props.modelValue)
const showNewOperationFields = ref(false)

// Computed
const filteredOperations = computed(() => {
  if (!searchTerm.value.trim()) {
    return props.operations
  }
  
  const search = searchTerm.value.toLowerCase()
  return props.operations.filter(op => {
    return op.nombre.toLowerCase().includes(search) ||
           (op.categoria && op.categoria.toLowerCase().includes(search))
  })
})

const groupedOperations = computed(() => {
  const groups = {}
  
  filteredOperations.value.forEach(op => {
    const categoria = op.categoria || 'Sin categoría'
    if (!groups[categoria]) {
      groups[categoria] = []
    }
    groups[categoria].push(op)
  })
  
  return groups
})

// Watch for prop changes
watch(() => props.modelValue, (newVal) => {
  selectedOperation.value = newVal
  if (newVal !== null) {
    showNewOperationFields.value = false
  }
})

watch(() => props.operations, (newOperations) => {
  if (newOperations && newOperations.length > 0 && selectedOperation.value === null && !showNewOperationFields.value) {
    selectedOperation.value = newOperations[0].nombre
    emit('update:modelValue', newOperations[0].nombre)
  }
}, { immediate: true })

// Methods
function selectOperation(operationName) {
  selectedOperation.value = operationName
  showNewOperationFields.value = false
  nombreOperacion.value = ''
  categoriaOperacion.value = ''
  emit('update:modelValue', operationName)
}

function toggleNewOperation() {
  if (showNewOperationFields.value) {
    // Close new operation form - return to list
    showNewOperationFields.value = false
    nombreOperacion.value = ''
    categoriaOperacion.value = ''
    // Select first operation if available
    if (props.operations.length > 0) {
      const firstOp = props.operations[0].nombre
      selectedOperation.value = firstOp
      emit('update:modelValue', firstOp)
    }
  } else {
    // Open new operation form
    selectedOperation.value = null
    showNewOperationFields.value = true
    emit('update:modelValue', null)
    emit('new-operation-selected')
  }
}

function reset() {
  searchTerm.value = ''
  nombreOperacion.value = ''
  categoriaOperacion.value = ''
  showNewOperationFields.value = false
  selectedOperation.value = props.operations.length > 0 ? props.operations[0].nombre : null
  emit('update:modelValue', selectedOperation.value)
}

function getNewOperationData() {
  return {
    nombre: nombreOperacion.value,
    categoria: categoriaOperacion.value
  }
}

// Expose methods for parent
defineExpose({
  reset,
  getNewOperationData
})
</script>

<style scoped>
.operation-type-selector {
  width: 100%;
}

.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

label {
  display: block;
  margin: 0;
  font-weight: 500;
}

.add-button {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid #1a73e8;
  background-color: #ffffff;
  color: #1a73e8;
  font-size: 24px;
  font-weight: 300;
  line-height: 1;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.add-button:hover {
  background-color: #1a73e8;
  color: #ffffff;
  transform: scale(1.1);
}

.add-button.active {
  background-color: #d93025;
  border-color: #d93025;
  color: #ffffff;
  box-shadow: 0 2px 8px rgba(217, 48, 37, 0.3);
}

.add-button.active:hover {
  background-color: #c5221f;
  border-color: #c5221f;
}

.search-container {
  margin-bottom: 12px;
}

.operations-container {
  max-height: 300px;
  overflow-y: auto;
  overflow-x: hidden;
  border: 1px solid #dadce0;
  border-radius: 8px;
  padding: 12px;
  background-color: #ffffff;
}

.operations-container::-webkit-scrollbar {
  width: 8px;
}

.operations-container::-webkit-scrollbar-track {
  background: #f1f3f4;
  border-radius: 4px;
}

.operations-container::-webkit-scrollbar-thumb {
  background: #dadce0;
  border-radius: 4px;
}

.operations-container::-webkit-scrollbar-thumb:hover {
  background: #bdc1c6;
}

.no-results {
  padding: 12px;
  text-align: center;
  color: #5f6368;
  font-size: 14px;
  background-color: #f8f9fa;
  border-radius: 4px;
}

.operation-group {
  margin-bottom: 16px;
}

.operation-group:last-child {
  margin-bottom: 0;
}

.category-header {
  font-weight: 600;
  font-size: 13px;
  color: #5f6368;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.operations {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.new-operation-fields {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>

