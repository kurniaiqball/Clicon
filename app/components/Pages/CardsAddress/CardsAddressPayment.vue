
<script setup>
import { ref } from 'vue'

const emit = defineEmits(['open-add-card'])

const activeMenu = ref(null)

const cards = [
  {
    id: 1,
    balance: '$95, 400.00 USD',
    number: '3814',
    owner: 'Kevin Gilbert',
    type: 'visa',
    color: 'blue'
  },
  {
    id: 2,
    balance: '$87, 583.00 USD',
    number: '1761',
    owner: 'Kevin Gilbert',
    type: 'mastercard',
    color: 'green'
  }
]

const toggleMenu = (id) => {
  activeMenu.value = activeMenu.value === id ? null : id
}

const closeMenu = () => {
  activeMenu.value = null
}
</script>

<template>
  <section class="payment-section">

    <div class="payment-header">
      <h2>PAYMENT OPTION</h2>

      <button
        type="button"
        class="add-card-button"
        @click="emit('open-add-card')"
      >
        Add Card
        <i class="fa-solid fa-arrow-right"></i>
      </button>
    </div>

    <div class="payment-body">

      <div
        v-for="card in cards"
        :key="card.id"
        class="payment-card"
        :class="card.color"
      >

        <div class="card-top">
          <span class="card-balance">
            {{ card.balance }}
          </span>

          <button
            type="button"
            class="card-menu-button"
            @click="toggleMenu(card.id)"
          >
            <i class="fa-solid fa-ellipsis"></i>
          </button>

          <div
            v-if="activeMenu === card.id"
            class="card-dropdown"
          >
            <button type="button" @click="closeMenu">
              Edit Card
            </button>

            <button type="button" @click="closeMenu">
              Delete Card
            </button>
          </div>
        </div>

        <div class="card-number">
          <span class="card-label">CARD NUMBER</span>

          <div class="number-content">
            <span>**** **** ****</span>
            <strong>{{ card.number }}</strong>
            <i class="fa-regular fa-copy"></i>
          </div>
        </div>

        <div class="card-footer">

          <div v-if="card.type === 'visa'" class="visa-logo">
            VISA
          </div>

          <div v-else class="mastercard-logo">
            <span></span>
            <span></span>
          </div>

          <span class="card-owner">
            {{ card.owner }}
          </span>

        </div>

      </div>

    </div>

  </section>
</template>

<style scoped>
.payment-section {
  width: 100%;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  box-sizing: border-box;
}

.payment-header {
  min-height: 37px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e4e7e9;
}

.payment-header h2 {
  margin: 0;
  color: #191c1f;
  font-size: 11px;
  font-weight: 500;
}

.add-card-button {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0;
  border: none;
  background: transparent;
  color: #fa8232;
  font-family: inherit;
  font-size: 11px;
  cursor: pointer;
}

.add-card-button i {
  font-size: 12px;
}

.payment-body {
  padding: 16px;
  display: flex;
  flex-wrap: wrap;
  gap: 17px;
}

.payment-card {
  position: relative;
  width: 214px;
  height: 142px;
  padding: 17px;
  border-radius: 3px;
  box-sizing: border-box;
  color: #ffffff;
  overflow: visible;
}

.payment-card.blue {
  background: #185d80;
}

.payment-card.green {
  background: #20a51d;
}

.card-top {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-balance {
  font-size: 12px;
  font-weight: 500;
}

.card-menu-button {
  width: 22px;
  height: 20px;
  padding: 0;
  border: none;
  background: transparent;
  color: #ffffff;
  font-size: 13px;
  cursor: pointer;
}

.card-dropdown {
  position: absolute;
  z-index: 5;
  top: 27px;
  right: -50px;
  width: 100px;
  padding: 5px 0;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12);
}

.card-dropdown button {
  width: 100%;
  padding: 8px 10px;
  display: block;
  border: none;
  background: transparent;
  color: #5f6c72;
  text-align: left;
  font-family: inherit;
  font-size: 10px;
  cursor: pointer;
}

.card-dropdown button:hover {
  background: #f2f4f5;
}

.card-number {
  margin-top: 18px;
}

.card-label {
  display: block;
  margin-bottom: 5px;
  color: rgba(255, 255, 255, 0.7);
  font-size: 8px;
}

.number-content {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
}

.number-content strong {
  font-size: 16px;
  font-weight: 400;
}

.number-content i {
  margin-left: 2px;
  font-size: 11px;
  opacity: 0.7;
}

.card-footer {
  position: absolute;
  right: 17px;
  bottom: 17px;
  left: 17px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.visa-logo {
  font-size: 14px;
  font-weight: 800;
  font-style: italic;
}

.mastercard-logo {
  position: relative;
  width: 32px;
  height: 20px;
  display: flex;
  align-items: center;
}

.mastercard-logo span {
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background: #ffffff;
}

.mastercard-logo span + span {
  margin-left: -7px;
  opacity: 0.75;
}

.card-owner {
  font-size: 10px;
}

@media (max-width: 600px) {
  .payment-body {
    gap: 12px;
  }

  .payment-card {
    width: 100%;
    max-width: 260px;
  }
}
</style>
