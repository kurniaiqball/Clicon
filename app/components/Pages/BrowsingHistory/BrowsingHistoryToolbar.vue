
<script setup>
import { ref } from 'vue'

// =========================
// STATE
// =========================

const searchQuery = ref('')
const selectedDate = ref('')
const browsingEnabled = ref(true)

// =========================
// EMIT EVENTS
// =========================

const emit = defineEmits([
  'search',
  'date-change',
  'toggle'
])

// =========================
// SEARCH
// =========================

const handleSearch = () => {
  emit('search', searchQuery.value)
}

// =========================
// DATE FILTER
// =========================

const handleDateChange = () => {
  emit('date-change', selectedDate.value)
}

// =========================
// TOGGLE BROWSING HISTORY
// =========================

const toggleBrowsing = () => {
  browsingEnabled.value = !browsingEnabled.value

  emit('toggle', browsingEnabled.value)
}
</script>

<template>
  <section class="browsing-toolbar">

    <!-- TITLE AND TOGGLE -->
    <div class="toolbar-header">

      <h2>Browsing History</h2>

      <div class="toggle-wrapper">

        <span>
          Turn Browsing History {{ browsingEnabled ? 'on' : 'off' }}
        </span>

        <button
          type="button"
          class="toggle-button"
          :class="{ enabled: browsingEnabled }"
          :aria-pressed="browsingEnabled"
          @click="toggleBrowsing"
        >
          <span class="toggle-circle"></span>
        </button>

      </div>

    </div>

    <!-- SEARCH AND DATE -->
    <div class="toolbar-filters">

      <!-- SEARCH -->
      <div class="search-box">

        <i class="fa-solid fa-magnifying-glass"></i>

        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search in browsing history"
          @input="handleSearch"
        >

      </div>

      <!-- DATE FILTER -->
      <div class="date-box">

        <i class="fa-regular fa-calendar"></i>

        <input
          v-model="selectedDate"
          type="date"
          @change="handleDateChange"
        >

      </div>

    </div>

  </section>
</template>

<style scoped>
.browsing-toolbar {
  width: 100%;
  margin-bottom: 12px;
}

.toolbar-header {
  min-height: 28px;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
}

.toolbar-header h2 {
  margin: 0;
  color: #191c1f;
  font-size: 17px;
  font-weight: 500;
}

.toggle-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toggle-wrapper span {
  color: #191c1f;
  font-size: 10px;
}

.toggle-button {
  position: relative;
  width: 30px;
  height: 15px;
  padding: 0;
  border: none;
  border-radius: 20px;
  background: #929fa5;
  cursor: pointer;
  transition: 0.2s ease;
}

.toggle-button.enabled {
  background: #fa8232;
}

.toggle-circle {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #ffffff;
  transition: 0.2s ease;
}

.toggle-button.enabled .toggle-circle {
  left: 17px;
}

.toolbar-filters {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
}

.search-box,
.date-box {
  height: 34px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 11px;
  border: 1px solid #e4e7e9;
  box-sizing: border-box;
}

.search-box i,
.date-box i {
  color: #fa8232;
  font-size: 11px;
}

.search-box input,
.date-box input {
  width: 100%;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: none;
  outline: none;
  background: transparent;
  color: #191c1f;
  font-family: inherit;
  font-size: 10px;
}

.search-box input::placeholder,
.date-box input::placeholder {
  color: #929fa5;
}

/* RESPONSIVE */
@media (max-width: 600px) {
  .toolbar-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .toolbar-filters {
    grid-template-columns: 1fr;
  }
}
</style>
