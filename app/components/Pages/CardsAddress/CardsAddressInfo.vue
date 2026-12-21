
<script setup>
const addresses = [
  {
    title: 'BILLING ADDRESS',
    name: 'Kevin Gilbert',
    address: 'East Tejturi Bazar, Word No. 04, Road No. 13/x, House no. 1320/C, Flat No. 5D, Dhaka-1200, Bangladesh',
    phone: '+1-202-555-0118',
    email: 'kevin.gilbert@gmail.com'
  },
  {
    title: 'SHIPPING ADDRESS',
    name: 'Kevin Gilbert',
    address: 'East Tejturi Bazar, Word No. 04, Road No. 13/x, House no. 1320/C, Flat No. 5D, Dhaka-1200, Bangladesh',
    phone: '+1-202-555-0118',
    email: 'kevin.gilbert@gmail.com'
  }
]
</script>

<template>
  <section class="address-section">

    <div
      v-for="address in addresses"
      :key="address.title"
      class="address-card"
    >

      <!-- HEADER -->
      <div class="address-header">
        <h2>{{ address.title }}</h2>
      </div>

      <!-- CONTENT -->
      <div class="address-content">

        <h3>{{ address.name }}</h3>

        <p class="address-text">
          {{ address.address }}
        </p>

        <p class="address-detail">
          <strong>Phone Number:</strong>
          {{ address.phone }}
        </p>

        <p class="address-detail">
          <strong>Email:</strong>
          {{ address.email }}
        </p>

        <button type="button" class="edit-address-button">
          EDIT ADDRESS
        </button>

      </div>

    </div>

  </section>
</template>

<style scoped>
.address-section {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 17px;
}

.address-card {
  min-width: 0;
  background: #ffffff;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  box-sizing: border-box;
}

.address-header {
  min-height: 37px;
  padding: 0 16px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e4e7e9;
}

.address-header h2 {
  margin: 0;
  color: #191c1f;
  font-size: 11px;
  font-weight: 500;
}

.address-content {
  padding: 19px 16px 17px;
}

.address-content h3 {
  margin: 0 0 10px;
  color: #191c1f;
  font-size: 12px;
  font-weight: 500;
}

.address-text {
  margin: 0 0 10px;
  color: #5f6c72;
  font-size: 10px;
  line-height: 1.6;
}

.address-detail {
  margin: 8px 0;
  color: #5f6c72;
  font-size: 10px;
  line-height: 1.5;
}

.address-detail strong {
  color: #191c1f;
  font-weight: 500;
}

.edit-address-button {
  min-width: 111px;
  height: 35px;
  margin-top: 10px;
  padding: 0 14px;
  border: 1px solid #addcff;
  background: #ffffff;
  color: #2da5e7;
  font-family: inherit;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.edit-address-button:hover {
  background: #2da5e7;
  border-color: #2da5e7;
  color: #ffffff;
}

@media (max-width: 768px) {
  .address-section {
    grid-template-columns: 1fr;
  }
}
</style>
