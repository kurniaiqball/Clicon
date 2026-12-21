
<script setup>
const searchKeyword = ref('')
const selectedSort = ref('Most Popular')

const sortOptions = [
  'Most Popular',
  'Newest',
  'Oldest'
]
</script>

<template>
  <div class="blog-toolbar">

    <!-- SEARCH -->
    <form class="blog-search" @submit.prevent>
      <input
        v-model="searchKeyword"
        type="text"
        placeholder="Search..."
      />

      <button type="submit" aria-label="Search">
        <i class="fa-solid fa-magnifying-glass"></i>
      </button>
    </form>

    <!-- SORT -->
    <div class="sort-wrapper">
      <label for="blog-sort">Sort by:</label>

      <div class="sort-select">
        <select
          id="blog-sort"
          v-model="selectedSort"
        >
          <option
            v-for="option in sortOptions"
            :key="option"
            :value="option"
          >
            {{ option }}
          </option>
        </select>

        <i class="fa-solid fa-chevron-down"></i>
      </div>
    </div>

  </div>
</template>

<style scoped>
.blog-toolbar {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 14px;
}

/* SEARCH */
.blog-search {
  width: 48%;
  height: 38px;
  display: flex;
  align-items: center;
  border: 1px solid #e5e7eb;
  background: #ffffff;
  box-sizing: border-box;
}

.blog-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 12px;
  border: none;
  outline: none;
  color: #191c1f;
  font-size: 11px;
}

.blog-search input::placeholder {
  color: #929fa5;
}

.blog-search button {
  width: 38px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: transparent;
  color: #475156;
  font-size: 12px;
  cursor: pointer;
}

/* SORT */
.sort-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
}

.sort-wrapper label {
  color: #191c1f;
  font-size: 11px;
  white-space: nowrap;
}

.sort-select {
  position: relative;
  width: 145px;
  height: 38px;
}

.sort-select select {
  width: 100%;
  height: 100%;
  padding: 0 30px 0 10px;
  appearance: none;
  border: 1px solid #e5e7eb;
  outline: none;
  background: #ffffff;
  color: #5f6c72;
  font-size: 11px;
  cursor: pointer;
}

.sort-select i {
  position: absolute;
  top: 50%;
  right: 11px;
  transform: translateY(-50%);
  color: #929fa5;
  font-size: 9px;
  pointer-events: none;
}

/* TABLET */
@media (max-width: 768px) {
  .blog-toolbar {
    gap: 12px;
  }

  .blog-search {
    width: 55%;
  }

  .sort-select {
    width: 125px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .blog-toolbar {
    flex-direction: column;
    align-items: stretch;
  }

  .blog-search {
    width: 100%;
  }

  .sort-wrapper {
    justify-content: flex-end;
  }
}
</style>
