
<script setup>
const activities = [
  {
    message: 'Your order has been delivered. Thank you for shopping at Clicon!',
    date: '23 Jan, 2021 at 7:32 PM',
    icon: 'fa-solid fa-check-double',
    type: 'success'
  },
  {
    message: 'Our delivery man (John Wick) Has picked-up your order for delivery.',
    date: '23 Jan, 2021 at 2:00 PM',
    icon: 'fa-regular fa-user',
    type: 'info'
  },
  {
    message: 'Your order has reached at last mile hub.',
    date: '22 Jan, 2021 at 8:00 AM',
    icon: 'fa-solid fa-location-dot',
    type: 'info'
  },
  {
    message: 'Your order on the way to (last mile) hub.',
    date: '21 Jan, 2021 at 5:32 AM',
    icon: 'fa-regular fa-map',
    type: 'info'
  },
  {
    message: 'Your order is successfully verified.',
    date: '20 Jan, 2021 at 7:32 PM',
    icon: 'fa-regular fa-circle-check',
    type: 'success'
  },
  {
    message: 'Your order has been confirmed.',
    date: '19 Jan, 2021 at 2:51 PM',
    icon: 'fa-regular fa-calendar',
    type: 'info'
  }
]
</script>

<template>
  <section class="order-activity">

    <!-- SECTION TITLE -->
    <div class="activity-header">
      <h2>Order Activity</h2>
    </div>

    <!-- ACTIVITY LIST -->
    <div class="activity-list">

      <div
        v-for="(activity, index) in activities"
        :key="index"
        class="activity-item"
      >

        <!-- ICON -->
        <div
          class="activity-icon"
          :class="activity.type"
        >
          <i :class="activity.icon"></i>
        </div>

        <!-- DESCRIPTION -->
        <div class="activity-content">

          <p class="activity-message">
            {{ activity.message }}
          </p>

          <span class="activity-date">
            {{ activity.date }}
          </span>

        </div>

      </div>

    </div>

  </section>
</template>

<style scoped>
.order-activity {
  width: 100%;
  padding: 18px;
  box-sizing: border-box;
  background: #ffffff;
  border-top: 1px solid #e5e7eb;
}

/* HEADER */
.activity-header {
  margin-bottom: 15px;
}

.activity-header h2 {
  margin: 0;
  color: #191c1f;
  font-size: 14px;
  font-weight: 600;
}

/* ACTIVITY LIST */
.activity-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* ACTIVITY ITEM */
.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

/* ICON */
.activity-icon {
  width: 29px;
  height: 29px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 2px;
  font-size: 13px;
}

.activity-icon.success {
  color: #2db224;
  background: #eaf8eb;
}

.activity-icon.info {
  color: #2da5e7;
  background: #eaf6fc;
}

/* CONTENT */
.activity-content {
  min-width: 0;
  padding-top: 2px;
}

.activity-message {
  margin: 0 0 4px;
  color: #191c1f;
  font-size: 10px;
  line-height: 1.5;
}

.activity-date {
  display: block;
  color: #929fa5;
  font-size: 10px;
}

/* MOBILE */
@media (max-width: 480px) {
  .order-activity {
    padding: 14px 12px;
  }

  .activity-header h2 {
    font-size: 13px;
  }

  .activity-message {
    font-size: 10px;
  }
}
</style>
