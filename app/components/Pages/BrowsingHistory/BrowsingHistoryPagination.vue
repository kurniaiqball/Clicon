
<script setup>
const emit = defineEmits(['load-more'])
</script>

<template>
  <div class="pagination-container">
    <button
      type="button"
      class="load-more-button"
      @click="emit('load-more')"
    >
      <i class="fa-solid fa-spinner"></i>
      LOAD MORE
    </button>
  </div>
</template>

<style scoped>
.pagination-container {
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 18px 0 30px;
}

.load-more-button {
  min-width: 125px;
  height: 38px;
  padding: 0 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid #e4e7e9;
  border-radius: 2px;
  background: #ffffff;
  color: #fa8232;
  font-family: inherit;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.load-more-button:hover {
  border-color: #fa8232;
  background: #fa8232;
  color: #ffffff;
}

.load-more-button i {
  font-size: 10px;
}
</style>
