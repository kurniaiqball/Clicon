
<script setup>
const account = {
  name: 'Kevin Gilbert',
  location: 'Dhaka-1207, Bangladesh',
  email: 'kevin.gilbert@gmail.com',
  secondaryEmail: 'kevin12345@gmail.com',
  phone: '+1-202-555-0118',
  image: '/images/image.png'
}

const billing = {
  name: 'Kevin Gilbert',
  address: 'East Tajuri Bazar, Word No. 04, Road No. 13/x, House no. 1320/C, Flat No. 5D, Dhaka-1200, Bangladesh',
  phone: '+1-202-555-0118',
  email: 'kevin.gilbert@gmail.com'
}

const statistics = [
  {
    title: 'Total Orders',
    value: '154',
    icon: 'fa-solid fa-rocket',
    type: 'total'
  },
  {
    title: 'Pending Orders',
    value: '05',
    icon: 'fa-regular fa-credit-card',
    type: 'pending'
  },
  {
    title: 'Completed Orders',
    value: '149',
    icon: 'fa-solid fa-cube',
    type: 'completed'
  }
]
</script>

<template>
  <section class="dashboard-overview">

    <!-- GREETING -->
    <div class="welcome-section">
      <h2>Hello, Kevin</h2>

      <p>
        From your account dashboard, you can easily check & view your
        <NuxtLink to="/order-history">Recent Orders</NuxtLink>,
        manage your
        <NuxtLink to="/cards-address">Shipping and Billing Addresses</NuxtLink>
        and edit your
        <NuxtLink to="/setting">Password and Account Details</NuxtLink>.
      </p>
    </div>

    <!-- OVERVIEW CARDS -->
    <div class="overview-grid">

      <!-- ACCOUNT INFO -->
      <div class="info-card">

        <div class="card-heading">
          <h3>ACCOUNT INFO</h3>
        </div>

        <div class="card-content">

          <div class="profile">
            <img :src="account.image" alt="Kevin Gilbert">

            <div>
              <h4>{{ account.name }}</h4>
              <p>{{ account.location }}</p>
            </div>
          </div>

          <div class="account-details">
            <p>
              <span>Email:</span>
              {{ account.email }}
            </p>

            <p>
              <span>Sec Email:</span>
              {{ account.secondaryEmail }}
            </p>

            <p>
              <span>Phone:</span>
              {{ account.phone }}
            </p>
          </div>

          <NuxtLink to="/setting" class="edit-button">
            EDIT ACCOUNT
          </NuxtLink>

        </div>
      </div>

      <!-- BILLING ADDRESS -->
      <div class="info-card">

        <div class="card-heading">
          <h3>BILLING ADDRESS</h3>
        </div>

        <div class="card-content billing-content">

          <h4>{{ billing.name }}</h4>

          <p class="billing-address">
            {{ billing.address }}
          </p>

          <p>
            <span>Phone Number:</span>
            {{ billing.phone }}
          </p>

          <p>
            <span>Email:</span>
            {{ billing.email }}
          </p>

          <NuxtLink to="/cards-address" class="edit-button">
            EDIT ADDRESS
          </NuxtLink>

        </div>
      </div>

      <!-- ORDER STATISTICS -->
      <div class="statistics-list">

        <div
          v-for="item in statistics"
          :key="item.type"
          class="stat-card"
          :class="item.type"
        >

          <div class="stat-icon">
            <i :class="item.icon"></i>
          </div>

          <div class="stat-info">
            <h3>{{ item.value }}</h3>
            <p>{{ item.title }}</p>
          </div>

        </div>

      </div>

    </div>

  </section>
</template>

<style scoped>
.dashboard-overview {
  width: 100%;
  min-width: 0;
}

/* GREETING */
.welcome-section {
  margin-bottom: 20px;
}

.welcome-section h2 {
  margin: 0 0 10px;
  color: #191c1f;
  font-size: 20px;
  font-weight: 600;
}

.welcome-section p {
  max-width: 560px;
  margin: 0;
  color: #5f6c72;
  font-size: 13px;
  line-height: 1.6;
}

.welcome-section a {
  color: #2da5e7;
  text-decoration: none;
}

.welcome-section a:hover {
  color: #fa8232;
}

/* OVERVIEW GRID */
.overview-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 15px;
  align-items: stretch;
}

/* INFO CARD */
.info-card {
  min-width: 0;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  background: #ffffff;
}

.card-heading {
  min-height: 38px;
  padding: 0 15px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid #e5e7eb;
}

.card-heading h3 {
  margin: 0;
  color: #191c1f;
  font-size: 12px;
  font-weight: 600;
}

.card-content {
  padding: 15px;
}

/* PROFILE */
.profile {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.profile img {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 50%;
  object-fit: cover;
}

.profile h4,
.billing-content h4 {
  margin: 0 0 4px;
  color: #191c1f;
  font-size: 12px;
  font-weight: 600;
}

.profile p {
  margin: 0;
  color: #5f6c72;
  font-size: 10px;
  line-height: 1.5;
}

/* ACCOUNT DETAILS */
.account-details {
  display: flex;
  flex-direction: column;
  gap: 9px;
  margin-bottom: 15px;
}

.account-details p,
.billing-content p {
  margin: 0;
  color: #5f6c72;
  font-size: 10px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.account-details span,
.billing-content span {
  color: #191c1f;
}

/* BILLING */
.billing-content h4 {
  margin-bottom: 10px;
}

.billing-content .billing-address {
  margin-bottom: 8px;
}

.billing-content p {
  margin-bottom: 7px;
}

/* EDIT BUTTON */
.edit-button {
  min-height: 32px;
  padding: 0 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #2da5e7;
  color: #2da5e7;
  background: #ffffff;
  font-size: 10px;
  font-weight: 600;
  text-decoration: none;
  transition: 0.2s ease;
}

.edit-button:hover {
  color: #ffffff;
  background: #2da5e7;
}

/* STATISTICS */
.statistics-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.stat-card {
  min-height: 75px;
  padding: 12px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-radius: 4px;
  box-sizing: border-box;
}

.stat-card.total {
  background: #eaf6fc;
}

.stat-card.pending {
  background: #fff2eb;
}

.stat-card.completed {
  background: #eaf8eb;
}

.stat-icon {
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  border-radius: 3px;
  font-size: 19px;
}

.total .stat-icon {
  color: #2da5e7;
}

.pending .stat-icon {
  color: #fa8232;
}

.completed .stat-icon {
  color: #2db224;
}

.stat-info h3 {
  margin: 0 0 5px;
  color: #191c1f;
  font-size: 16px;
  font-weight: 600;
}

.stat-info p {
  margin: 0;
  color: #5f6c72;
  font-size: 11px;
}

/* TABLET */
@media (max-width: 1000px) {
  .overview-grid {
    grid-template-columns: 1fr 1fr;
  }

  .statistics-list {
    grid-column: span 2;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
  }
}

/* MOBILE */
@media (max-width: 600px) {
  .overview-grid {
    grid-template-columns: 1fr;
  }

  .statistics-list {
    grid-column: auto;
    grid-template-columns: 1fr;
  }

  .welcome-section h2 {
    font-size: 18px;
  }
}
</style>
