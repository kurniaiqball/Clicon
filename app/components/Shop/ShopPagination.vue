
<template>
  <div class="pagination-wrapper">

    <button
      class="pagination-arrow"
      aria-label="Previous page"
    >
      <i class="fa-solid fa-chevron-left"></i>
    </button>

    <button class="pagination-number active">
      1
    </button>

    <button class="pagination-number">
      2
    </button>

    <button class="pagination-number">
      3
    </button>

    <button class="pagination-number">
      4
    </button>

    <button class="pagination-number">
      5
    </button>

    <span class="pagination-dots">
      ...
    </span>

    <button class="pagination-number">
      12
    </button>

    <button
      class="pagination-arrow"
      aria-label="Next page"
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

.pagination-number:hover,
.pagination-arrow:hover {
  border-color: #fa8232;
  color: #fa8232;
}

/* ACTIVE PAGE */

.pagination-number.active {
  background: #fa8232;
  border-color: #fa8232;
  color: #ffffff;
}

/* =========================
   DOTS
========================= */

.pagination-dots {
  color: #77878f;
  font-size: 13px;
  padding: 0 2px;
}

/* =========================
   RESPONSIVE
========================= */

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
