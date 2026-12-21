
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['close', 'add'])

const name = ref('')
const cardNumber = ref('')
const expireDate = ref('')
const cvc = ref('')

const addCard = () => {
  emit('add', {
    name: name.value,
    cardNumber: cardNumber.value,
    expireDate: expireDate.value,
    cvc: cvc.value
  })
}
</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">

    <div class="add-card-modal">

      <!-- HEADER -->
      <div class="modal-header">
        <h2>ADD NEW CARD</h2>

        <button
          type="button"
          class="close-button"
          @click="emit('close')"
        >
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <!-- FORM -->
      <form class="modal-body" @submit.prevent="addCard">

        <!-- NAME ON CARD -->
        <div class="form-group">
          <label for="card-name">Name on Card</label>

          <input
            id="card-name"
            v-model="name"
            type="text"
          >
        </div>

        <!-- CARD NUMBER -->
        <div class="form-group">
          <label for="card-number">Card Number</label>

          <input
            id="card-number"
            v-model="cardNumber"
            type="text"
            inputmode="numeric"
            maxlength="19"
          >
        </div>

        <!-- EXPIRE DATE AND CVC -->
        <div class="form-row">

          <div class="form-group">
            <label for="expire-date">Expire Date</label>

            <input
              id="expire-date"
              v-model="expireDate"
              type="text"
              placeholder=""
            >
          </div>

          <div class="form-group">
            <label for="cvc">CVC</label>

            <input
              id="cvc"
              v-model="cvc"
              type="text"
              inputmode="numeric"
              maxlength="4"
            >
          </div>

        </div>

        <!-- ADD BUTTON -->
        <button type="submit" class="add-card-submit">
          ADD CARD
        </button>

      </form>

    </div>

  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.5);
}

.add-card-modal {
  width: 100%;
  max-width: 364px;
  background: #ffffff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.15);
}

.modal-header {
  height: 44px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e4e7e9;
  box-sizing: border-box;
}

.modal-header h2 {
  margin: 0;
  color: #191c1f;
  font-size: 12px;
  font-weight: 500;
}

.close-button {
  width: 25px;
  height: 25px;
  padding: 0;
  border: none;
  background: transparent;
  color: #929fa5;
  font-size: 16px;
  cursor: pointer;
}

.modal-body {
  padding: 22px 20px 20px;
}

.form-group {
  width: 100%;
  min-width: 0;
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 8px;
  color: #191c1f;
  font-size: 12px;
  font-weight: 400;
}

.form-group input {
  width: 100%;
  height: 38px;
  padding: 0 10px;
  border: 1px solid #e4e7e9;
  border-radius: 0;
  outline: none;
  box-sizing: border-box;
  color: #191c1f;
  font-family: inherit;
  font-size: 12px;
}

.form-group input:focus {
  border-color: #fa8232;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}

.form-row .form-group {
  margin-bottom: 15px;
}

.add-card-submit {
  height: 42px;
  padding: 0 21px;
  margin-top: 5px;
  border: none;
  border-radius: 2px;
  background: #fa8232;
  color: #ffffff;
  font-family: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.add-card-submit:hover {
  background: #e9782d;
}

@media (max-width: 480px) {
  .add-card-modal {
    max-width: 100%;
  }

  .modal-body {
    padding: 18px 15px;
  }
}
</style>
