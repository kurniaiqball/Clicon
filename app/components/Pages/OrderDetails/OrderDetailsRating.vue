
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['close', 'publish'])

const selectedRating = ref(5)
const feedback = ref('')

const ratings = [
  { value: 5, label: '5 Star Rating' },
  { value: 4, label: '4 Star Rating' },
  { value: 3, label: '3 Star Rating' },
  { value: 2, label: '2 Star Rating' },
  { value: 1, label: '1 Star Rating' }
]

const publishReview = () => {
  emit('publish', {
    rating: selectedRating.value,
    feedback: feedback.value
  })
}
</script>

<template>
  <div class="rating-overlay" @click.self="emit('close')">
    <div class="rating-modal">

      <!-- HEADER -->
      <div class="modal-header">
        <h3>BILLING ADDRESS</h3>

        <button
          type="button"
          class="close-button"
          @click="emit('close')"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <!-- BODY -->
      <div class="modal-body">

        <!-- RATING -->
        <div class="form-group">
          <label for="rating">Rating</label>

          <div class="rating-select">
            <div class="stars">
              <i
                v-for="star in 5"
                :key="star"
                class="fa-solid fa-star"
                :class="{ inactive: star > selectedRating }"
              ></i>
            </div>

            <select
              id="rating"
              v-model.number="selectedRating"
            >
              <option
                v-for="rating in ratings"
                :key="rating.value"
                :value="rating.value"
              >
                {{ rating.label }}
              </option>
            </select>

            <i class="fa-solid fa-chevron-down select-arrow"></i>
          </div>
        </div>

        <!-- FEEDBACK -->
        <div class="form-group">
          <label for="feedback">Feedback</label>

          <textarea
            id="feedback"
            v-model="feedback"
            placeholder="Write down your feedback about our product & services"
          ></textarea>
        </div>

        <!-- BUTTON -->
        <button
          type="button"
          class="publish-button"
          @click="publishReview"
        >
          PUBLISH REVIEW
        </button>

      </div>
    </div>
  </div>
</template>

<style scoped>
.rating-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.8);
}

.rating-modal {
  width: 100%;
  max-width: 406px;
  background: #ffffff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.15);
}

.modal-header {
  min-height: 45px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e4e7e9;
}

.modal-header h3 {
  margin: 0;
  color: #191c1f;
  font-size: 12px;
  font-weight: 500;
}

.close-button {
  width: 28px;
  height: 28px;
  border: none;
  background: transparent;
  color: #5f6c72;
  font-size: 17px;
  cursor: pointer;
}

.modal-body {
  padding: 22px 20px 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #191c1f;
  font-size: 13px;
  font-weight: 400;
}

.rating-select {
  position: relative;
  height: 38px;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 0 12px;
  border: 1px solid #e4e7e9;
  box-sizing: border-box;
}

.stars {
  display: flex;
  gap: 2px;
  color: #fa8232;
  font-size: 12px;
}

.stars .inactive {
  color: #cbd2d6;
}

.rating-select select {
  flex: 1;
  min-width: 0;
  height: 100%;
  appearance: none;
  border: none;
  outline: none;
  background: transparent;
  color: #5f6c72;
  font-family: inherit;
  font-size: 12px;
  cursor: pointer;
}

.select-arrow {
  position: absolute;
  right: 12px;
  color: #929fa5;
  font-size: 11px;
  pointer-events: none;
}

.form-group textarea {
  width: 100%;
  height: 106px;
  padding: 12px;
  resize: none;
  border: 1px solid #e4e7e9;
  outline: none;
  box-sizing: border-box;
  color: #191c1f;
  font-family: inherit;
  font-size: 12px;
}

.form-group textarea::placeholder {
  color: #929fa5;
}

.form-group textarea:focus,
.rating-select:focus-within {
  border-color: #fa8232;
}

.publish-button {
  height: 49px;
  padding: 0 27px;
  border: none;
  border-radius: 3px;
  background: #fa8232;
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.publish-button:hover {
  background: #e9782d;
}

@media (max-width: 480px) {
  .rating-modal {
    max-width: 100%;
  }

  .modal-body {
    padding: 18px 15px;
  }

  .publish-button {
    width: 100%;
  }
}
</style>
