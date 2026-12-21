
<script setup>
import { ref } from 'vue'

const activeTab = ref('DESCRIPTION')

const tabs = [
  'DESCRIPTION',
  'ADDITIONAL INFORMATION',
  'SPECIFICATION',
  'REVIEW'
]

const features = [
  {
    icon: 'fa-award',
    text: 'Free 1 Year Warranty'
  },
  {
    icon: 'fa-truck',
    text: 'Free Shipping & Fastest Delivery'
  },
  {
    icon: 'fa-hand-holding-dollar',
    text: '100% Money-back guarantee'
  },
  {
    icon: 'fa-headset',
    text: '24/7 Customer support'
  },
  {
    icon: 'fa-credit-card',
    text: 'Secure payment method'
  }
]

const shippingInformation = [
  {
    label: 'Courier:',
    value: '2-4 days, free shipping'
  },
  {
    label: 'Local Shipping:',
    value: 'up to one week, $19.00'
  },
  {
    label: 'UPS Ground Shipping:',
    value: '4-6 days, $29.00'
  },
  {
    label: 'Unishop Global Export:',
    value: '3-4 days, $39.00'
  }
]
</script>

<template>
  <section class="product-tabs">

    <!-- =========================
         TAB HEADER
    ========================== -->

    <div class="tab-header">

      <button
        v-for="tab in tabs"
        :key="tab"
        type="button"
        class="tab-button"
        :class="{ active: activeTab === tab }"
        @click="activeTab = tab"
      >
        {{ tab }}
      </button>

    </div>

    <!-- =========================
         TAB CONTENT
    ========================== -->

    <div class="tab-content">

      <!-- DESCRIPTION TAB -->
      <div
        v-if="activeTab === 'DESCRIPTION'"
        class="description-layout"
      >

        <!-- DESCRIPTION COLUMN -->
        <div class="description-column">

          <h3>Description</h3>

          <p>
            The most powerful MacBook Pro ever is here. With the
            blazing-fast M1 Pro or M1 Max chip — the first Apple
            silicon designed for pros — you get groundbreaking
            performance and amazing battery life. Add to that a
            stunning Liquid Retina XDR display, the best camera
            and audio ever in a Mac notebook, and all the ports
            you need. The first notebook of its kind, this
            MacBook Pro is a beast. M1 Pro takes the exceptional
            performance of the M1 architecture to a whole new
            level for pro users.
          </p>

          <p>
            Even the most ambitious projects are easily handled
            with up to 10 CPU cores, up to 16 GPU cores, a
            16-core Neural Engine, and dedicated encode and
            decode media engines that support H.264, HEVC,
            and ProRes codecs.
          </p>

        </div>

        <!-- FEATURE COLUMN -->
        <div class="feature-column">

          <h3>Feature</h3>

          <div class="feature-list">

            <div
              v-for="feature in features"
              :key="feature.text"
              class="feature-item"
            >
              <i
                class="fa-solid"
                :class="feature.icon"
              ></i>

              <span>{{ feature.text }}</span>
            </div>

          </div>

        </div>

        <!-- SHIPPING COLUMN -->
        <div class="shipping-column">

          <h3>Shipping Information</h3>

          <div class="shipping-list">

            <div
              v-for="shipping in shippingInformation"
              :key="shipping.label"
              class="shipping-item"
            >
              <strong>{{ shipping.label }}</strong>
              <span>{{ shipping.value }}</span>
            </div>

          </div>

        </div>

      </div>

      <!-- ADDITIONAL INFORMATION TAB -->
      <div
        v-else-if="activeTab === 'ADDITIONAL INFORMATION'"
        class="other-tab-content"
      >
        <h3>Additional Information</h3>

        <div class="specification-row">
          <span>Brand</span>
          <span>Apple</span>
        </div>

        <div class="specification-row">
          <span>Product Type</span>
          <span>Laptop</span>
        </div>

        <div class="specification-row">
          <span>Color</span>
          <span>Space Gray, Silver</span>
        </div>

        <div class="specification-row">
          <span>Memory</span>
          <span>16GB</span>
        </div>

        <div class="specification-row">
          <span>Storage</span>
          <span>512GB SSD</span>
        </div>

      </div>

      <!-- SPECIFICATION TAB -->
      <div
        v-else-if="activeTab === 'SPECIFICATION'"
        class="other-tab-content"
      >
        <h3>Technical Specifications</h3>

        <div class="specification-row">
          <span>Processor</span>
          <span>Apple Silicon</span>
        </div>

        <div class="specification-row">
          <span>Display</span>
          <span>Liquid Retina XDR</span>
        </div>

        <div class="specification-row">
          <span>Operating System</span>
          <span>macOS</span>
        </div>

        <div class="specification-row">
          <span>Connectivity</span>
          <span>Wi-Fi, Bluetooth</span>
        </div>

        <div class="specification-row">
          <span>Storage Type</span>
          <span>SSD</span>
        </div>

      </div>

      <!-- REVIEW TAB -->
      <div
        v-else
        class="other-tab-content"
      >
        <h3>Customer Reviews</h3>

        <div class="review-item">

          <div class="review-stars">
            <i
              v-for="star in 5"
              :key="star"
              class="fa-solid fa-star"
            ></i>
          </div>

          <strong>Great product!</strong>

          <p>
            Excellent performance and premium design.
            Very comfortable to use for everyday work.
          </p>

        </div>

      </div>

    </div>

  </section>
</template>

<style scoped>

/* =========================
   PRODUCT TABS
========================= */

.product-tabs {
  width: 100%;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  box-sizing: border-box;
}

/* =========================
   TAB HEADER
========================= */

.tab-header {
  width: 100%;
  min-height: 39px;

  display: flex;
  align-items: stretch;
  justify-content: center;

  border-bottom: 1px solid #e5e7eb;
}

.tab-button {
  position: relative;

  min-width: 115px;
  padding: 0 22px;

  border: none;
  background: transparent;

  color: #5f6c72;

  font-size: 10px;
  font-weight: 500;

  white-space: nowrap;
  cursor: pointer;

  transition: color 0.2s ease;
}

.tab-button:hover {
  color: #fa8232;
}

.tab-button.active {
  color: #191c1f;
}

.tab-button.active::after {
  content: '';

  position: absolute;
  bottom: 0;
  left: 0;

  width: 100%;
  height: 2px;

  background: #fa8232;
}

/* =========================
   TAB CONTENT
========================= */

.tab-content {
  width: 100%;
  padding: 30px 27px;

  box-sizing: border-box;
}

/* =========================
   DESCRIPTION LAYOUT
========================= */

.description-layout {
  display: grid;

  grid-template-columns: 1.7fr 0.8fr 0.9fr;

  gap: 25px;

  align-items: start;
}

/* COLUMN TITLE */

.description-layout h3,
.other-tab-content h3 {
  margin: 0 0 12px;

  color: #191c1f;

  font-size: 12px;
  font-weight: 600;
}

/* =========================
   DESCRIPTION COLUMN
========================= */

.description-column {
  min-width: 0;
}

.description-column p {
  margin: 0 0 10px;

  color: #5f6c72;

  font-size: 10px;
  line-height: 1.6;

  text-align: left;
}

/* =========================
   FEATURE COLUMN
========================= */

.feature-column {
  min-width: 0;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 11px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 9px;

  color: #191c1f;

  font-size: 10px;
  line-height: 1.4;
}

.feature-item i {
  width: 14px;
  flex-shrink: 0;

  color: #fa8232;

  font-size: 14px;
  text-align: center;
}

/* =========================
   SHIPPING COLUMN
========================= */

.shipping-column {
  min-width: 0;

  padding-left: 16px;

  border-left: 1px solid #e5e7eb;
}

.shipping-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.shipping-item {
  display: block;

  color: #5f6c72;

  font-size: 10px;
  line-height: 1.5;
}

.shipping-item strong {
  color: #191c1f;
  font-weight: 500;
}

/* =========================
   OTHER TAB CONTENT
========================= */

.other-tab-content {
  width: 100%;
  min-height: 150px;
}

.specification-row {
  display: grid;
  grid-template-columns: 1fr 1fr;

  padding: 12px 15px;

  border-bottom: 1px solid #e5e7eb;

  font-size: 12px;
}

.specification-row:nth-child(even) {
  background: #f7f8f9;
}

.specification-row span:first-child {
  color: #5f6c72;
}

.specification-row span:last-child {
  color: #191c1f;
  font-weight: 500;
}

/* =========================
   REVIEW
========================= */

.review-item {
  padding: 15px;

  border: 1px solid #e5e7eb;
}

.review-stars {
  display: flex;
  gap: 4px;

  margin-bottom: 10px;

  color: #fa8232;
  font-size: 11px;
}

.review-item strong {
  color: #191c1f;
  font-size: 12px;
}

.review-item p {
  color: #5f6c72;
  font-size: 11px;
  line-height: 1.6;
}

/* =========================
   RESPONSIVE
========================= */

@media (max-width: 900px) {

  .description-layout {
    grid-template-columns: 1.3fr 0.8fr;
    gap: 25px;
  }

  .shipping-column {
    grid-column: 1 / -1;

    padding-left: 0;
    padding-top: 18px;

    border-left: none;
    border-top: 1px solid #e5e7eb;
  }

}

@media (max-width: 600px) {

  .tab-header {
    justify-content: flex-start;
    overflow-x: auto;
  }

  .tab-button {
    min-width: auto;
    padding: 14px 16px;
    font-size: 9px;
  }

  .tab-content {
    padding: 20px 16px;
  }

  .description-layout {
    grid-template-columns: 1fr;
    gap: 22px;
  }

  .shipping-column {
    grid-column: auto;
  }

  .specification-row {
    grid-template-columns: 1fr;
    gap: 6px;
  }

}

</style>
