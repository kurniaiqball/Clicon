
<script setup>
import { computed } from 'vue'

// =========================
// PROPS
// =========================

const props = defineProps({
  currentPage: {
    type: Number,
    default: 1
  },
  totalPages: {
    type: Number,
    default: 1
  }
})

// =========================
// EMITS
// =========================

const emit = defineEmits(['change-page'])

// =========================
// PAGE NUMBERS
// =========================

const visiblePages = computed(() => {
  const total = props.totalPages
  const current = props.currentPage

  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1)
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, '...', total]
  }

  if (current >= total - 3) {
    return [
      1,
      '...',
      total - 4,
      total - 3,
      total - 2,
      total - 1,
      total
    ]
  }

  return [
    1,
    '...',
    current - 1,
    current,
    current + 1,
    '...',
    total
  ]
})

// =========================
// CHANGE PAGE
// =========================

const goToPage = (page) => {
  if (page === '...') return

  if (page < 1 || page > props.totalPages) return

  if (page === props.currentPage) return

  emit('change-page', page)
}

const previousPage = () => {
  goToPage(props.currentPage - 1)
}

const nextPage = () => {
  goToPage(props.currentPage + 1)
}
</script>

<template>
  <div class="pagination-wrapper">

    <!-- PREVIOUS -->
    <button
      class="pagination-arrow"
      aria-label="Previous page"
      :disabled="currentPage <= 1"
      @click="previousPage"
    >
      <i class="fa-solid fa-chevron-left"></i>
    </button>

    <!-- PAGE NUMBERS -->
    <template
      v-for="(page, index) in visiblePages"
      :key="`${page}-${index}`"
    >
      <span
        v-if="page === '...'"
        class="pagination-dots"
      >
        ...
      </span>

      <button
        v-else
        class="pagination-number"
        :class="{ active: currentPage === page }"
        :aria-label="`Page ${page}`"
        :aria-current="currentPage === page ? 'page' : undefined"
        @click="goToPage(page)"
      >
        {{ page }}
      </button>
    </template>

    <!-- NEXT -->
    <button
      class="pagination-arrow"
      aria-label="Next page"
      :disabled="currentPage >= totalPages"
      @click="nextPage"
    >
      <i class="fa-solid fa-chevron-right"></i>
    </button>

  </div>
</template>

<style scoped>

/* =========================
   PAGINATION
========================= */

.pagination-wrapper {
  width: 100%;

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;

  margin-top: 30px;
  padding: 15px 0;
}

/* =========================
   NUMBER BUTTON
========================= */

.pagination-number,
.pagination-arrow {
  width: 34px;
  height: 34px;

  display: flex;
  justify-content: center;
  align-items: center;

  border: 1px solid #e5e5e5;
  border-radius: 50%;

  background: #ffffff;
  color: #191c1f;

  font-size: 12px;
  cursor: pointer;

  transition: 0.2s ease;
}

.pagination-number:hover:not(:disabled),
.pagination-arrow:hover:not(:disabled) {
  border-color: #fa8232;
  color: #fa8232;
}

/* ACTIVE PAGE */

.pagination-number.active {
  background: #fa8232;
  border-color: #fa8232;
  color: #ffffff;
}

/* DISABLED BUTTON */

.pagination-arrow:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* DOTS */

.pagination-dots {
  color: #77878f;
  font-size: 13px;
  padding: 0 2px;
}

/* RESPONSIVE */

@media (max-width: 450px) {
  .pagination-wrapper {
    gap: 5px;
  }

  .pagination-number,
  .pagination-arrow {
    width: 30px;
    height: 30px;
    font-size: 11px;
  }
}

</style>
