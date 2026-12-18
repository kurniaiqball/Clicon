
<script setup>
import { ref } from 'vue'

const email = ref('')
const message = ref('')

const subscribe = () => {
  if (!email.value.trim()) {
    message.value = 'Silakan masukkan alamat email.'
    return
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    message.value = 'Format email belum benar.'
    return
  }

  message.value = 'Terima kasih! Email berhasil dimasukkan.'
  email.value = ''
}
</script>

<template>
  <section class="newsletter-section">
    <div class="newsletter-container">

      <h2>Subscribe to our newsletter</h2>

      <p>
        Praesent fringilla erat a lacinia egestas. Donec vehicula tempor
        libero et cursus. Donec non quam urna. Quisque vitae porta ipsum.
      </p>

      <!-- SUBSCRIBE FORM -->
      <form class="newsletter-form" @submit.prevent="subscribe">

        <input
          v-model="email"
          type="email"
          placeholder="Email address"
          aria-label="Email address"
        />

        <button type="submit">
          SUBSCRIBE
          <i class="fa-solid fa-arrow-right"></i>
        </button>

      </form>

      <p v-if="message" class="newsletter-message">
        {{ message }}
      </p>

      <!-- BRAND LOGOS -->
      <div class="newsletter-brands">
        <span class="google">Google</span>
        <span class="amazon">amazon</span>
        <span class="philips">PHILIPS</span>
        <span class="toshiba">TOSHIBA</span>
        <span class="samsung">SAMSUNG</span>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* SECTION */
.newsletter-section {
  width: 100%;
  padding: 40px 20px 35px;
  background: #1b6391;
  box-sizing: border-box;
}

.newsletter-container {
  width: 100%;
  max-width: 550px;
  margin: auto;
  text-align: center;
}

/* TITLE */
.newsletter-container h2 {
  color: #ffffff;
  font-size: 20px;
  font-weight: 600;
  margin: 0 0 10px;
}

/* DESCRIPTION */
.newsletter-container > p {
  color: #d5e5ef;
  font-size: 10px;
  line-height: 1.7;
  margin: 0 0 18px;
}

/* FORM */
.newsletter-form {
  width: 100%;
  max-width: 380px;
  margin: auto;

  display: flex;
  align-items: center;

  padding: 4px;
  background: #ffffff;
  box-sizing: border-box;
}

.newsletter-form input {
  flex: 1;
  min-width: 0;

  padding: 11px 12px;

  border: none;
  outline: none;

  color: #191c1f;
  font-size: 11px;
}

.newsletter-form input::placeholder {
  color: #999999;
}

.newsletter-form button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  padding: 11px 13px;

  border: none;
  background: #fa8232;
  color: #ffffff;

  font-size: 9px;
  font-weight: 600;

  white-space: nowrap;
  cursor: pointer;
  transition: 0.3s;
}

.newsletter-form button:hover {
  background: #e66c20;
}

.newsletter-form button i {
  font-size: 10px;
}

/* MESSAGE */
.newsletter-message {
  color: #ffffff;
  font-size: 10px;
  margin-top: 10px;
}

/* BRANDS */
.newsletter-brands {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;

  gap: 30px;
  margin-top: 28px;

  color: #ffffff;
  opacity: 0.85;
}

.newsletter-brands span {
  font-size: 12px;
  font-weight: 600;
}

.google {
  font-weight: 500 !important;
}

.amazon {
  font-weight: 700 !important;
  letter-spacing: -1px;
}

.philips {
  letter-spacing: 1px;
}

.toshiba {
  letter-spacing: 1px;
}

.samsung {
  letter-spacing: 1px;
}

/* RESPONSIVE */
@media (max-width: 480px) {
  .newsletter-section {
    padding: 35px 15px;
  }

  .newsletter-container h2 {
    font-size: 18px;
  }

  .newsletter-brands {
    gap: 18px;
  }

  .newsletter-brands span {
    font-size: 10px;
  }
}
</style>
