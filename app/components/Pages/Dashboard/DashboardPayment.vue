
<script setup>
import { ref } from 'vue'

const showMenu = ref(null)

const cards = [
  {
    id: 1,
    balance: '$95,400.00 USD',
    number: '3814',
    name: 'Kevin Gilbert',
    type: 'visa'
  },
  {
    id: 2,
    balance: '$87,583.00 USD',
    number: '1761',
    name: 'Kevin Gilbert',
    type: 'mastercard'
  }
]

const toggleMenu = (id) => {
  showMenu.value = showMenu.value === id ? null : id
}
</script>

<template>
  <section class="payment-section">

    <!-- SECTION HEADER -->
    <div class="section-header">
      <h3>PAYMENT OPTION</h3>

      <NuxtLink to="/cards-address" class="add-card">
        Add Card
        <i class="fa-solid fa-arrow-right"></i>
      </NuxtLink>
    </div>

    <!-- PAYMENT CARDS -->
    <div class="payment-content">

      <div
        v-for="card in cards"
        :key="card.id"
        class="payment-card"
        :class="card.type"
      >

        <!-- CARD TOP -->
        <div class="card-top">
          <span class="balance">{{ card.balance }}</span>

          <div class="card-menu-wrapper">

            <button
              class="more-button"
              @click="toggleMenu(card.id)"
            >
              <i class="fa-solid fa-ellipsis"></i>
            </button>

            <div
              v-if="showMenu === card.id"
              class="card-dropdown"
            >
              <button @click="showMenu = null">
                Edit Card
              </button>

              <button @click="showMenu = null">
                Delete Card
              </button>
            </div>

          </div>
        </div>

        <!-- CARD NUMBER -->
        <div class="card-number">
          <span>CARD NUMBER</span>

          <div class="number">
            <span>**** **** ****</span>
            <strong>{{ card.number }}</strong>

            <i class="fa-regular fa-copy"></i>
          </div>
        </div>

        <!-- CARD BOTTOM -->
        <div class="card-bottom">

          <div v-if="card.type === 'visa'" class="visa-logo">
            VISA
          </div>

          <div v-else class="mastercard-logo">
            <span></span>
            <span></span>
          </div>

          <span class="card-owner">{{ card.name }}</span>

        </div>

      </div>

    </div>

  </section>
</template>

<style scoped>
.payment-section {
  width: 100%;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  background: #ffffff;
}

/* HEADER */
.section-header {
  min-height: 42px;
  padding: 0 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e5e7eb;
}

.section-header h3 {
  margin: 0;
  color: #191c1f;
  font-size: 12px;
  font-weight: 600;
}

.add-card {
  padding: 5px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  border: none;
  background: transparent;
  color: #fa8232;
  font-size: 11px;
  cursor: pointer;
  text-decoration: none;
}

.add-card:hover {
  color: #d96518;
}

/* PAYMENT CONTENT */
.payment-content {
  padding: 15px;
  display: flex;
  flex-wrap: wrap;
  gap: 15px;
}

/* PAYMENT CARD */
.payment-card {
  position: relative;
  width: 220px;
  min-height: 145px;
  padding: 15px;
  box-sizing: border-box;
  border-radius: 3px;
  color: #ffffff;
  overflow: visible;
}

.payment-card.visa {
  background: #185b7c;
}

.payment-card.mastercard {
  background: #22a51c;
}

/* CARD TOP */
.card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.balance {
  font-size: 12px;
  font-weight: 500;
}

.card-menu-wrapper {
  position: relative;
}

.more-button {
  width: 25px;
  height: 22px;
  border: none;
  background: transparent;
  color: #ffffff;
  cursor: pointer;
}

.more-button:hover {
  opacity: 0.7;
}

/* DROPDOWN */
.card-dropdown {
  position: absolute;
  top: 25px;
  right: 0;
  z-index: 10;
  width: 110px;
  padding: 5px 0;
  background: #ffffff;
  box-shadow: 0 3px 12px rgba(0, 0, 0, 0.15);
  border-radius: 3px;
}

.card-dropdown button {
  width: 100%;
  padding: 9px 10px;
  border: none;
  background: #ffffff;
  color: #5f6c72;
  text-align: left;
  font-size: 10px;
  cursor: pointer;
}

.card-dropdown button:hover {
  background: #f2f4f5;
}

/* CARD NUMBER */
.card-number {
  margin-top: 17px;
}

.card-number > span {
  display: block;
  margin-bottom: 5px;
  color: rgba(255, 255, 255, 0.75);
  font-size: 9px;
}

.number {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
}

.number strong {
  font-weight: 500;
}

.number i {
  margin-left: 3px;
  font-size: 11px;
  cursor: pointer;
}

/* CARD BOTTOM */
.card-bottom {
  margin-top: 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.visa-logo {
  font-size: 16px;
  font-weight: 800;
  font-style: italic;
}

.mastercard-logo {
  display: flex;
  align-items: center;
}

.mastercard-logo span {
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: #ffffff;
  opacity: 0.9;
}

.mastercard-logo span + span {
  margin-left: -7px;
}

.card-owner {
  font-size: 10px;
}

/* MOBILE */
@media (max-width: 480px) {
  .payment-content {
    justify-content: center;
  }

  .payment-card {
    width: 100%;
    max-width: 260px;
  }
}
</style>
