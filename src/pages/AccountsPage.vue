<template>
  <div class="accounts-page">
    <AccountForm 
      :proveedores="props.proveedores"
      :cuentas="props.cuentas"
      :operations="props.operations"
      :categorias="props.categorias"
      @reload-operations="emit('reload-operations')"
      @reload-data="emit('reload-data')"
    />
  </div>
</template>

<script setup>
import AccountForm from '../components/organisms/AccountForm.vue'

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
</script>

<style scoped>
.accounts-page {
  width: 100%;
}
</style>

