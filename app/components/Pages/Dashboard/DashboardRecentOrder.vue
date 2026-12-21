
<script setup>
const orders = [
  {
    id: '#96459761',
    status: 'IN PROGRESS',
    date: 'Dec 30, 2019 05:18',
    total: '$1,500 (5 Products)',
    type: 'progress'
  },
  {
    id: '#71667167',
    status: 'COMPLETED',
    date: 'Feb 2, 2019 19:28',
    total: '$80 (1 Products)',
    type: 'completed'
  },
  {
    id: '#95214362',
    status: 'CANCELED',
    date: 'Mar 20, 2019 23:14',
    total: '$160 (3 Products)',
    type: 'canceled'
  },
  {
    id: '#71667167',
    status: 'COMPLETED',
    date: 'Feb 2, 2019 19:28',
    total: '$80 (1 Products)',
    type: 'completed'
  },
  {
    id: '#51746385',
    status: 'COMPLETED',
    date: 'Feb 2, 2019 19:28',
    total: '$2,300 (2 Products)',
    type: 'completed'
  },
  {
    id: '#51746385',
    status: 'CANCELED',
    date: 'Dec 30, 2019 07:52',
    total: '$70 (1 Products)',
    type: 'canceled'
  },
  {
    id: '#673971743',
    status: 'COMPLETED',
    date: 'Dec 7, 2019 23:26',
    total: '$220 (1 Products)',
    type: 'completed'
  }
]
</script>

<template>
  <section class="recent-order-section">

    <!-- SECTION HEADER -->
    <div class="section-header">
      <h3>RECENT ORDER</h3>

      <NuxtLink to="/order-history" class="view-all">
        View All
        <i class="fa-solid fa-arrow-right"></i>
      </NuxtLink>
    </div>

    <!-- ORDER TABLE -->
    <div class="table-wrapper">
      <table class="order-table">

        <thead>
          <tr>
            <th>ORDER ID</th>
            <th>STATUS</th>
            <th>DATE</th>
            <th>TOTAL</th>
            <th>ACTION</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="(order, index) in orders"
            :key="index"
          >
            <td class="order-id">
              {{ order.id }}
            </td>

            <td>
              <span
                class="status"
                :class="order.type"
              >
                {{ order.status }}
              </span>
            </td>

            <td>{{ order.date }}</td>

            <td>{{ order.total }}</td>

            <td>
              <NuxtLink
                to="/order-details"
                class="view-details"
              >
                View Details
                <i class="fa-solid fa-arrow-right"></i>
              </NuxtLink>
            </td>
          </tr>
        </tbody>

      </table>
    </div>

  </section>
</template>

<style scoped>
.recent-order-section {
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

.view-all {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fa8232;
  font-size: 11px;
  text-decoration: none;
}

.view-all:hover {
  color: #d96518;
}

/* TABLE WRAPPER */
.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

/* TABLE */
.order-table {
  width: 100%;
  min-width: 650px;
  border-collapse: collapse;
  text-align: left;
}

.order-table thead {
  background: #f2f4f5;
}

.order-table th {
  height: 32px;
  padding: 0 12px;
  color: #5f6c72;
  font-size: 9px;
  font-weight: 500;
  white-space: nowrap;
}

.order-table td {
  height: 35px;
  padding: 0 12px;
  border-bottom: 1px solid #f2f4f5;
  color: #5f6c72;
  font-size: 10px;
  white-space: nowrap;
}

.order-table tbody tr:last-child td {
  border-bottom: none;
}

.order-table tbody tr:hover {
  background: #fafafa;
}

/* ORDER ID */
.order-id {
  color: #191c1f !important;
  font-weight: 500;
}

/* STATUS */
.status {
  font-size: 10px;
  font-weight: 600;
}

.status.progress {
  color: #fa8232;
}

.status.completed {
  color: #2db224;
}

.status.canceled {
  color: #ee5858;
}

/* VIEW DETAILS */
.view-details {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: #2da5e7;
  font-size: 10px;
  font-weight: 500;
  text-decoration: none;
}

.view-details:hover {
  color: #fa8232;
}

/* MOBILE */
@media (max-width: 600px) {
  .section-header {
    padding: 0 12px;
  }

  .table-wrapper {
    overflow-x: auto;
  }
}
</style>
