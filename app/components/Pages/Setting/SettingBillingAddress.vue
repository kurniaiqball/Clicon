
<script setup>
import { ref } from 'vue'

const billing = ref({
  firstName: 'Kevin',
  lastName: 'Gilbert',
  company: '',
  address: 'Road No. 13/x, House no. 1320/C, Flat No. 5D',
  country: 'Bangladesh',
  state: '',
  city: 'Dhaka',
  zipCode: '1207',
  email: 'kevin12345@gmail.com',
  phone: '+1-202-555-0118'
})

const countries = [
  'Bangladesh',
  'Indonesia',
  'United States',
  'United Kingdom'
]

const states = [
  'Select...',
  'Dhaka',
  'Chittagong',
  'Khulna',
  'Rajshahi'
]

const cities = [
  'Dhaka',
  'Chittagong',
  'Khulna',
  'Rajshahi'
]

const saveBillingAddress = () => {
  console.log('Billing Address:', billing.value)
}
</script>

<template>
  <section class="address-section">

    <!-- HEADER -->
    <div class="section-header">
      <h2>BILLING ADDRESS</h2>
    </div>

    <!-- FORM -->
    <form
      class="address-form"
      @submit.prevent="saveBillingAddress"
    >

      <!-- FIRST NAME & LAST NAME -->
      <div class="form-row">

        <div class="form-group">
          <label>First Name</label>
          <input
            v-model="billing.firstName"
            type="text"
          >
        </div>

        <div class="form-group">
          <label>Last Name</label>
          <input
            v-model="billing.lastName"
            type="text"
          >
        </div>

      </div>

      <!-- COMPANY NAME -->
      <div class="form-group">
        <label>
          Company Name <span>(Optional)</span>
        </label>

        <input
          v-model="billing.company"
          type="text"
        >
      </div>

      <!-- ADDRESS -->
      <div class="form-group">
        <label>Address</label>

        <input
          v-model="billing.address"
          type="text"
        >
      </div>

      <!-- COUNTRY -->
      <div class="form-group">
        <label>Country</label>

        <select v-model="billing.country">
          <option
            v-for="country in countries"
            :key="country"
            :value="country"
          >
            {{ country }}
          </option>
        </select>
      </div>

      <!-- REGION / STATE -->
      <div class="form-group">
        <label>Region/State</label>

        <select v-model="billing.state">
          <option value="" disabled>Select...</option>

          <option
            v-for="state in states.slice(1)"
            :key="state"
            :value="state"
          >
            {{ state }}
          </option>
        </select>
      </div>

      <!-- CITY & ZIP CODE -->
      <div class="form-row">

        <div class="form-group">
          <label>City</label>

          <select v-model="billing.city">
            <option
              v-for="city in cities"
              :key="city"
              :value="city"
            >
              {{ city }}
            </option>
          </select>
        </div>

        <div class="form-group">
          <label>Zip Code</label>

          <input
            v-model="billing.zipCode"
            type="text"
          >
        </div>

      </div>

      <!-- EMAIL -->
      <div class="form-group">
        <label>Email</label>

        <input
          v-model="billing.email"
          type="email"
        >
      </div>

      <!-- PHONE NUMBER -->
      <div class="form-group">
        <label>Phone Number</label>

        <input
          v-model="billing.phone"
          type="text"
        >
      </div>

      <!-- SAVE BUTTON -->
      <button type="submit" class="save-button">
        SAVE CHANGES
      </button>

    </form>

  </section>
</template>

<style scoped>
.address-section {
  width: 100%;
  min-width: 0;
  border: 1px solid #e4e7e9;
  background: #ffffff;
  box-sizing: border-box;
}

.section-header {
  height: 37px;
  padding: 0 12px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e4e7e9;
  box-sizing: border-box;
}

.section-header h2 {
  margin: 0;
  color: #191c1f;
  font-size: 11px;
  font-weight: 500;
}

.address-form {
  padding: 13px 12px;
}

.form-group {
  width: 100%;
  min-width: 0;
  margin-bottom: 11px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #191c1f;
  font-size: 10px;
  font-weight: 400;
}

.form-group label span {
  color: #929fa5;
}

.form-group input,
.form-group select {
  width: 100%;
  height: 25px;
  padding: 0 8px;
  border: 1px solid #e4e7e9;
  border-radius: 0;
  outline: none;
  background: #ffffff;
  color: #5f6c72;
  font-family: inherit;
  font-size: 9px;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus {
  border-color: #2da5e7;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px;
}

.save-button {
  height: 30px;
  padding: 0 14px;
  margin-top: 2px;
  border: none;
  border-radius: 1px;
  background: #fa8232;
  color: #ffffff;
  font-family: inherit;
  font-size: 9px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.save-button:hover {
  background: #e9782d;
}

@media (max-width: 420px) {
  .address-form {
    padding: 12px 10px;
  }

  .form-row {
    gap: 7px;
  }
}
</style>
