<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// ==============================
// DROPDOWN & POPUP
// ==============================

const showLanguage = ref(false)
const showCurrency = ref(false)
const showSignIn = ref(false)
const showPassword = ref(false)
const showCart = ref(false)

// ==============================
// SIGN IN
// ==============================

const email = ref('')
const password = ref('')

// ==============================
// SEARCH API
// ==============================

const searchKeyword = ref('')
const isSearching = ref(false)

const { searchProducts } = useProducts()

const handleSearch = async () => {
  const keyword = searchKeyword.value.trim()

  if (!keyword || isSearching.value) return

  isSearching.value = true

  try {
    await searchProducts(keyword)

    showCart.value = false

    await router.push({
      path: '/search',
      query: {
        q: keyword
      }
    })
  } catch (error) {
    console.error('Gagal melakukan pencarian:', error)
  } finally {
    isSearching.value = false
  }
}

// ==============================
// LANGUAGE & CURRENCY
// ==============================

const selectedLanguage = ref('English')
const selectedCurrency = ref('USD')

const languages = [
  {
    label: 'English',
    value: 'English',
    flag: '/images/flags/usa.png'
  },
  {
    label: 'Mandarin',
    value: 'Mandarin',
    flag: '/images/flags/china.png'
  },
  {
    label: 'Russian',
    value: 'Russian',
    flag: '/images/flags/rusia.png'
  }
]

const currencies = [
  { label: 'Dollar (USD)', value: 'USD' },
  { label: 'Euro (EUR)', value: 'EUR' }
]

// ==============================
// SHOPPING CART
// ==============================

const cartItems = ref([
  {
    id: 1,
    name: 'Canon EOS 1500D DSLR Camera Body+ 18-55 mm',
    image: '/images/products/cctv.png',
    quantity: 1,
    price: 1500
  },
  {
    id: 2,
    name: 'Simple Mobile 5G LTE Galaxy 12 Mini 512GB Gaming Phone',
    image: '/images/products/set.png',
    quantity: 2,
    price: 269
  }
])

const cartCount = computed(() => {
  return cartItems.value.reduce(
    (total, item) => total + item.quantity,
    0
  )
})

const cartSubtotal = computed(() => {
  return cartItems.value.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  )
})

const formatPrice = (price) => {
  return '$' + price.toLocaleString('en-US')
}

const removeCartItem = (id) => {
  cartItems.value = cartItems.value.filter(
    item => item.id !== id
  )
}

// ==============================
// SELECT LANGUAGE
// ==============================

const selectLanguage = (value) => {
  selectedLanguage.value = value
  showLanguage.value = false
}

// ==============================
// SELECT CURRENCY
// ==============================

const selectCurrency = (value) => {
  selectedCurrency.value = value
  showCurrency.value = false
}

// ==============================
// CURRENT LANGUAGE
// ==============================

const currentLanguage = () => {
  return languages.find(
    item => item.value === selectedLanguage.value
  )
}
</script>

<template>
  <header class="site-header">

    <!-- PROMOTIONAL BAR -->
    <div class="promo-bar">
      <div class="container promo-content">

        <div class="promo-label">
          <span class="promo-tag">Black</span>
          <span>Friday</span>
        </div>

        <div class="promo-offer">
          <span>Up to</span>
          <strong>59%</strong>
          <span>OFF</span>
        </div>

        <button class="promo-button">
          SHOP NOW
          <span>→</span>
        </button>

      </div>
    </div>

    <!-- TOP INFORMATION BAR -->
    <div class="top-bar">
      <div class="container top-content">

        <p>Welcome to Clicon online eCommerce store.</p>

        <div class="top-right">

          <span>Follow us:</span>

          <!-- SOCIAL LINKS -->
          <div class="social-links">

            <a href="https://x.com" aria-label="X" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.6 5.6 22H2.4l7.3-8.4L1.8 2h6.5l4.4 6.7L18.9 2Zm-1.1 18h1.7L7.2 3.9H5.4L17.8 20Z"/>
              </svg>
            </a>

            <a href="https://facebook.com" aria-label="Facebook" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v1.9H7v3.1h2.8v8h3.7Z"/>
              </svg>
            </a>

            <a href="https://pinterest.com" aria-label="Pinterest" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.1-1.8 0-2.7l1.3-5.5s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.8 1.5 1.7 0 1-.7 2.5-1 3.9-.3 1.2.6 2.2 1.8 2.2 2.1 0 3.7-2.2 3.7-5.4 0-2.8-2-4.8-4.9-4.8-3.4 0-5.4 2.5-5.4 5.1 0 1 .4 2.1.9 2.7.1.2.2.3.1.5l-.3 1.1c0 .2-.2.3-.4.2-1.5-.7-2.4-2.8-2.4-4.5 0-3.7 2.7-7.2 7.8-7.2 4.1 0 7.3 2.9 7.3 6.8 0 4.1-2.6 7.5-6.2 7.5-1.2 0-2.4-.7-2.8-1.5l-.8 3c-.3 1-.9 2-1.3 2.7A10 10 0 1 0 12 2Z"/>
              </svg>
            </a>

            <a href="https://reddit.com" aria-label="Reddit" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm5.5 8a1.5 1.5 0 1 1-1.2 2.4c.1.5.2 1 .2 1.5 0 2.5-2 4.1-4.5 4.1s-4.5-1.6-4.5-4.1c0-.5.1-1 .2-1.5A1.5 1.5 0 1 1 9 11c.9-.6 2-.9 3-.9s2.1.3 3 .9c.2-.2.4-.4.6-.5l.5-2.2 2.1.5a1.1 1.1 0 1 1-.2 1.2l-1.5-.4-.3 1.4c.2 0 .3 0 .3 0ZM10 13.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm4 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6ZM10.3 16c.5.5 1.1.7 1.7.7s1.2-.2 1.7-.7l.6.5c-.6.7-1.4 1-2.3-1s-1.7-.3-2.3-1l.6-.5Z"/>
              </svg>
            </a>

            <a href="https://youtube.com" aria-label="YouTube" target="_blank">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"/>
              </svg>
            </a>

            <a href="https://instagram.com" aria-label="Instagram" target="_blank">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none"/>
              </svg>
            </a>

          </div>

          <span class="top-divider"></span>

          <!-- LANGUAGE DROPDOWN -->
          <div class="dropdown-wrapper">

            <button
              class="dropdown-trigger"
              @click="showLanguage = !showLanguage; showCurrency = false"
            >
              <img
                :src="currentLanguage().flag"
                class="selected-flag"
                alt="Language flag"
              />

              {{
                selectedLanguage === 'English'
                  ? 'Eng'
                  : selectedLanguage === 'Mandarin'
                    ? '中文'
                    : 'Рус'
              }}

              <span>⌄</span>
            </button>

            <div
              v-if="showLanguage"
              class="dropdown-menu language-menu"
            >
              <button
                v-for="item in languages"
                :key="item.value"
                class="dropdown-option"
                @click="selectLanguage(item.value)"
              >
                <img
                  :src="item.flag"
                  class="language-flag"
                  :alt="item.label"
                />

                <span>{{ item.label }}</span>

                <i
                  v-if="selectedLanguage === item.value"
                  class="fa-solid fa-check"
                ></i>
              </button>
            </div>

          </div>

          <!-- CURRENCY DROPDOWN -->
          <div class="dropdown-wrapper">

            <button
              class="dropdown-trigger"
              @click="showCurrency = !showCurrency; showLanguage = false"
            >
              {{ selectedCurrency }}
              <span>⌄</span>
            </button>

            <div
              v-if="showCurrency"
              class="dropdown-menu currency-menu"
            >
              <button
                v-for="item in currencies"
                :key="item.value"
                class="dropdown-option"
                @click="selectCurrency(item.value)"
              >
                <span>{{ item.label }}</span>

                <i
                  v-if="selectedCurrency === item.value"
                  class="fa-solid fa-check"
                ></i>
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>

    <!-- MAIN HEADER -->
    <div class="main-header">
      <div class="container header-content">

        <!-- LOGO -->
        <NuxtLink to="/" class="logo">
          <span class="logo-symbol">O</span>
          <span>CLICON</span>
        </NuxtLink>

        <!-- SEARCH -->
        <!-- SEARCH -->
<form
  class="search-box"
  @submit.prevent="handleSearch"
>
  <input
    v-model="searchKeyword"
    type="text"
    placeholder="Search for anything..."
    :disabled="isSearching"
  />

  <button
    type="submit"
    aria-label="Search"
    :disabled="isSearching || !searchKeyword.trim()"
  >
    <svg viewBox="0 0 24 24" fill="none">
      <circle
        cx="10.8"
        cy="10.8"
        r="6.8"
        stroke="currentColor"
        stroke-width="1.8"
      />

      <path
        d="m16 16 5 5"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
      />
    </svg>
  </button>
</form>
           

        <!-- HEADER ACTIONS -->
        <div class="header-actions">

          <!-- WISHLIST -->
          <NuxtLink to="/wishlist" aria-label="Wishlist">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M20.8 8.8c0 5.2-8.8 11-8.8 11s-8.8-5.8-8.8-11A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z"
                stroke="currentColor"
                stroke-width="1.7"
                stroke-linejoin="round"
              />
            </svg>
          </NuxtLink>

          <!-- CART BUTTON & POPUP -->
          <div class="cart-wrapper">

            <button
              class="cart-link"
              aria-label="Cart"
              @click="showCart = !showCart"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M3 4h2l2.5 12h11L21 8H6"
                  stroke="currentColor"
                  stroke-width="1.7"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
                <circle cx="9" cy="20" r="1.5" fill="currentColor"/>
                <circle cx="18" cy="20" r="1.5" fill="currentColor"/>
              </svg>

              <span class="cart-count">2</span>
            </button>

            <!-- SHOPPING CART POPUP -->
            <div
              v-if="showCart"
              class="cart-popup"
              @click.stop
            >

              <!-- HEADER -->
              <div class="cart-popup-header">
                <h3>
                  Shopping Cart
                  <span>({{ String(cartCount).padStart(2, '0') }})</span>
                </h3>
              </div>

              <!-- PRODUCT LIST -->
              <div
                v-if="cartItems.length"
                class="cart-product-list"
              >

                <div
                  v-for="item in cartItems"
                  :key="item.id"
                  class="cart-product"
                >

                  <img
                    :src="item.image"
                    :alt="item.name"
                  />

                  <div class="cart-product-info">
                    <p>{{ item.name }}</p>

                    <span>
                      {{ item.quantity }} x
                      <strong>{{ formatPrice(item.price) }}</strong>
                    </span>
                  </div>

                  <button
                    class="remove-cart-item"
                    aria-label="Remove product"
                    @click="removeCartItem(item.id)"
                  >
                    &times;
                  </button>

                </div>

              </div>

              <!-- EMPTY CART -->
              <div v-else class="empty-cart">
                Your cart is empty.
              </div>

              <!-- SUBTOTAL -->
              <div class="cart-subtotal">
                <span>Sub-Total:</span>
                <strong>{{ formatPrice(cartSubtotal) }} USD</strong>
              </div>

              <!-- CHECKOUT -->
              <NuxtLink
                to="/checkout"
                class="cart-checkout-button"
                @click="showCart = false"
              >
                CHECKOUT NOW
                <i class="fa-solid fa-arrow-right"></i>
              </NuxtLink>

              <!-- VIEW CART -->
              <NuxtLink
               
                class="cart-view-button"
                @click="showCart = false"
              >
                VIEW CART
              </NuxtLink>

            </div>
          </div>

          <!-- ACCOUNT BUTTON -->
          <button
            class="account-button"
            aria-label="Account"
            @click="showSignIn = true; showCart = false"
          >
            <svg viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="8"
                r="3.5"
                stroke="currentColor"
                stroke-width="1.7"
              />
              <path
                d="M5 21v-2a7 7 0 0 1 14 0v2"
                stroke="currentColor"
                stroke-width="1.7"
              />
            </svg>
          </button>

        </div>
      </div>
    </div>

  </header>

  <!-- SIGN IN POPUP -->
  <div
    v-if="showSignIn"
    class="signin-overlay"
    @click.self="showSignIn = false"
  >
    <div class="signin-popup">

      <!-- CLOSE BUTTON -->
      <button
        class="signin-close"
        aria-label="Close"
        @click="showSignIn = false"
      >
        &times;
      </button>

      <!-- TITLE -->
      <div class="signin-header">
        <h2>Sign In</h2>
      </div>

      <!-- FORM -->
      <form class="signin-form" @submit.prevent>

        <!-- EMAIL -->
        <div class="signin-field">
          <label for="signin-email">Email Address</label>

          <input
            id="signin-email"
            v-model="email"
            type="email"
            placeholder="Email address"
            required
          />
        </div>

        <!-- PASSWORD -->
        <div class="signin-field">

          <div class="password-label">
            <label for="signin-password">Password</label>
            <a href="#" @click.prevent>Forget Password</a>
          </div>

          <div class="password-input">
            <input
              id="signin-password"
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Password"
              required
            />

            <button
              type="button"
              class="password-toggle"
              aria-label="Toggle password visibility"
              @click="showPassword = !showPassword"
            >
              <i
                :class="showPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye'"
              ></i>
            </button>
          </div>

        </div>

        <!-- LOGIN BUTTON -->
        <button type="submit" class="signin-button">
          LOGIN
          <i class="fa-solid fa-arrow-right"></i>
        </button>

        <!-- CREATE ACCOUNT -->
        <div class="create-account">
          <span>Don't have an account?</span>
          <a href="#" @click.prevent>Create Account</a>
        </div>

      </form>

    </div>
  </div>

</template>

<style scoped>

/* GLOBAL */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:global(html),
:global(body),
:global(#__nuxt) {
  width: 100%;
  min-height: 100%;
  margin: 0;
  padding: 0;
}

:global(html) {
  overflow-x: hidden;
}

:global(body) {
  font-family: Arial, Helvetica, sans-serif;
  color: #191c1f;
  background: #ffffff;
  overflow-x: hidden;
}

a {
  text-decoration: none;
  color: inherit;
}

button,
input {
  font: inherit;
}

button {
  cursor: pointer;
}

/* SITE HEADER */
.site-header {
  width: 100%;
  max-width: 100%;
  display: block;
  margin: 0;
  padding: 0;
}

/* CONTAINER */
.container {
  width: 100%;
  max-width: 1200px;
  padding-left: 20px;
  padding-right: 20px;
  margin: 0 auto;
  box-sizing: border-box;
}

/* PROMOTIONAL BAR */
.promo-bar {
  width: 100%;
  background: #191c1f;
  color: #ffffff;
}

.promo-content {
  min-height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.promo-label {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 16px;
  font-weight: 600;
  white-space: nowrap;
}

.promo-tag {
  display: inline-block;
  background: #ebc80c;
  color: #191c1f;
  padding: 5px 8px;
  font-size: 12px;
  font-weight: 800;
  transform: rotate(-3deg);
}

.promo-offer {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 16px;
  white-space: nowrap;
}

.promo-offer strong {
  color: #ebc80c;
  font-size: 25px;
  font-weight: 800;
}

.promo-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 22px;
  background: #ebc80c;
  color: #191c1f;
  border: none;
  font-size: 14px;
  font-weight: 800;
  white-space: nowrap;
  transition: background 0.2s ease;
}

.promo-button:hover {
  background: #f5d72a;
}

/* TOP INFORMATION BAR */
.top-bar {
  width: 100%;
  background: #1b6392;
  color: #ffffff;
  border-bottom: 1px solid rgba(255,255,255,0.15);
}

.top-content {
  min-height: 38px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  font-size: 12px;
}

.top-right {
  display: flex;
  align-items: center;
  gap: 12px;
  white-space: nowrap;
}

/* SOCIAL LINKS */
.social-links {
  display: flex;
  align-items: center;
  gap: 14px;
}

.social-links a {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  transition: opacity 0.2s ease;
}

.social-links a:hover {
  opacity: 0.65;
}

.social-links svg {
  display: block;
  width: 16px;
  height: 16px;
}

.top-divider {
  width: 1px;
  height: 18px;
  background: rgba(255,255,255,0.4);
  flex-shrink: 0;
}

/* DROPDOWN */
.dropdown-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  flex-shrink: 0;
}

.dropdown-trigger {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 8px 5px;
  border: none;
  background: transparent;
  color: #ffffff;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}

.dropdown-trigger:hover {
  color: #f5d94e;
}

.dropdown-trigger span {
  font-size: 11px;
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 7px);
  right: 0;
  z-index: 1000;
  min-width: 155px;
  padding: 7px 0;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  border-radius: 3px;
  box-shadow: 0 5px 18px rgba(0, 0, 0, 0.12);
}

.dropdown-option {
  width: 100%;
  min-height: 32px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 7px 13px;
  border: none;
  background: #ffffff;
  color: #475156;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
}

.dropdown-option:hover {
  background: #f2f4f5;
  color: #fa8232;
}

.dropdown-option i {
  margin-left: auto;
  color: #fa8232;
  font-size: 11px;
}

.currency-menu {
  min-width: 155px;
}

/* MAIN HEADER */
.main-header {
  width: 100%;
  background: #1b6392;
  color: #ffffff;
}

.header-content {
  min-height: 76px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
}

/* LOGO */
.logo {
  display: flex;
  align-items: center;
  gap: 9px;
  white-space: nowrap;
  font-size: 25px;
  font-weight: 800;
  letter-spacing: 0.5px;
}

.logo-symbol {
  width: 37px;
  height: 37px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #ffffff;
  color: #1b6392;
  display: grid;
  place-items: center;
  font-size: 27px;
  font-weight: 900;
}

/* SEARCH */
.search-box {
  display: flex;
  align-items: center;
  flex: 1;
  min-width: 0;
  max-width: 850px;
  height: 48px;
  background: #ffffff;
  border-radius: 3px;
  padding: 0 12px 0 16px;
}

.search-box button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}


.search-box input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: none;
  outline: none;
  color: #191c1f;
  font-size: 14px;
}

.search-box input::placeholder {
  color: #77878f;
}

.search-box button {
  flex-shrink: 0;
  border: none;
  background: transparent;
  color: #191c1f;
  width: 30px;
  display: grid;
  place-items: center;
}

.search-box svg {
  width: 19px;
  height: 19px;
}

/* HEADER ACTIONS */
.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-shrink: 0;
}

.header-actions a,
.header-actions .account-button,
.header-actions .cart-link {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-actions svg {
  display: block;
  width: 25px;
  height: 25px;
  color: #ffffff;
}

/* ACCOUNT BUTTON */
.account-button {
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

/* CART */
.cart-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.cart-link {
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

.cart-count {
  position: absolute;
  top: -9px;
  right: -9px;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  background: #ffffff;
  color: #1b6392;
  display: grid;
  place-items: center;
  font-size: 10px;
  font-weight: bold;
}

/* CART POPUP */
.cart-popup {
  position: absolute;
  top: calc(100% + 15px);
  right: -10px;
  z-index: 9999;
  width: 322px;
  padding: 0 20px 20px;
  background: #ffffff;
  color: #191c1f;
  border-radius: 3px;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.15);
}

/* CART HEADER */
.cart-popup-header {
  padding: 17px 0;
  border-bottom: 1px solid #eeeeee;
}

.cart-popup-header h3 {
  font-size: 14px;
  font-weight: 600;
}

.cart-popup-header h3 span {
  color: #77878f;
  font-weight: 400;
}

/* CART PRODUCT */
.cart-product {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 0;
  border-bottom: 1px solid #eeeeee;
}

.cart-product img {
  width: 69px;
  height: 69px;
  flex-shrink: 0;
  object-fit: contain;
  border: 1px solid #eeeeee;
}

.cart-product-info {
  flex: 1;
  min-width: 0;
}

.cart-product-info p {
  margin-bottom: 7px;
  color: #191c1f;
  font-size: 12px;
  line-height: 1.5;
}

.cart-product-info span {
  color: #77878f;
  font-size: 12px;
}

.cart-product-info strong {
  color: #2da5e9;
  font-weight: 600;
}

.remove-cart-item {
  align-self: center;
  padding: 3px;
  border: none;
  background: transparent;
  color: #92999d;
  font-size: 20px;
  cursor: pointer;
}

.remove-cart-item:hover {
  color: #fa8232;
}

/* EMPTY CART */
.empty-cart {
  padding: 25px 0;
  color: #77878f;
  font-size: 13px;
  text-align: center;
}

/* SUBTOTAL */
.cart-subtotal {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 0;
  font-size: 12px;
}

.cart-subtotal span {
  color: #77878f;
}

.cart-subtotal strong {
  color: #191c1f;
  font-weight: 600;
}

/* CHECKOUT BUTTON */
.cart-checkout-button {
  width: 100%;
  min-height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: #fa8232;
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  transition: background 0.2s ease;
}

.cart-checkout-button:hover {
  background: #e96e20;
}

/* VIEW CART BUTTON */
.cart-view-button {
  width: 100%;
  min-height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 10px;
  border: 1px solid #fa8232;
  color: #fa8232;
  font-size: 12px;
  font-weight: 700;
  transition: all 0.2s ease;
}

.cart-view-button:hover {
  background: #fa8232;
  color: #ffffff;
}

/* SIGN IN OVERLAY */
.signin-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(0, 0, 0, 0.55);
}

/* SIGN IN POPUP */
.signin-popup {
  position: relative;
  width: 100%;
  max-width: 450px;
  padding: 35px;
  background: #ffffff;
  border-radius: 4px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  color: #191c1f;
}

/* CLOSE BUTTON */
.signin-close {
  position: absolute;
  top: 12px;
  right: 16px;
  border: none;
  background: transparent;
  color: #77878f;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
}

.signin-close:hover {
  color: #191c1f;
}

/* SIGN IN HEADER */
.signin-header {
  text-align: center;
  margin-bottom: 30px;
}

.signin-header h2 {
  margin-bottom: 10px;
  font-size: 24px;
  font-weight: 700;
}

/* SIGN IN FORM */
.signin-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.signin-field {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.signin-field label {
  color: #191c1f;
  font-size: 14px;
  font-weight: 600;
}

/* INPUT */
.signin-field input {
  width: 100%;
  height: 46px;
  padding: 0 13px;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  outline: none;
  color: #191c1f;
  font-size: 13px;
}

.signin-field input:focus {
  border-color: #1b6392;
}

.signin-field input::placeholder {
  color: #a0a6aa;
}

/* PASSWORD */
.password-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.password-label a {
  color: #fa8232;
  font-size: 12px;
  font-weight: 600;
}

.password-label a:hover {
  text-decoration: underline;
}

.password-input {
  position: relative;
  display: flex;
  align-items: center;
}

.password-input input {
  padding-right: 42px;
}

.password-toggle {
  position: absolute;
  right: 13px;
  border: none;
  background: transparent;
  color: #77878f;
  cursor: pointer;
}

/* LOGIN BUTTON */
.signin-button {
  width: 100%;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: none;
  border-radius: 3px;
  background: #fa8232;
  color: #ffffff;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s ease;
}

.signin-button:hover {
  background: #e96e20;
}

/* CREATE ACCOUNT */
.create-account {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin-top: 5px;
  font-size: 13px;
  color: #77878f;
}

.create-account a {
  color: #fa8232;
  font-weight: 600;
  text-decoration: none;
}

.create-account a:hover {
  text-decoration: underline;
}

/* TABLET */
@media (max-width: 992px) {
  .header-content {
    gap: 20px;
  }

  .logo {
    font-size: 21px;
  }

  .logo-symbol {
    width: 33px;
    height: 33px;
    font-size: 24px;
  }

  .header-actions {
    gap: 15px;
  }

  .social-links {
    gap: 10px;
  }
}

/* MOBILE */
@media (max-width: 768px) {
  .promo-content {
    min-height: 48px;
    gap: 8px;
  }

  .promo-label {
    font-size: 13px;
  }

  .promo-tag {
    font-size: 10px;
    padding: 4px 6px;
  }

  .promo-offer {
    font-size: 12px;
    gap: 3px;
  }

  .promo-offer strong {
    font-size: 19px;
  }

  .promo-button {
    padding: 9px 11px;
    font-size: 10px;
    gap: 5px;
  }

  .top-content {
    min-height: 35px;
    font-size: 10px;
  }

  .top-right {
    gap: 8px;
  }

  .social-links {
    gap: 8px;
  }

  .social-links svg {
    width: 14px;
    height: 14px;
  }

  .dropdown-trigger {
    font-size: 10px;
  }

  .header-content {
    min-height: auto;
    padding-top: 15px;
    padding-bottom: 15px;
    flex-wrap: wrap;
    gap: 15px;
  }

  .logo {
    font-size: 21px;
  }

  .logo-symbol {
    width: 32px;
    height: 32px;
    font-size: 23px;
  }

  .search-box {
    order: 3;
    flex: 0 0 100%;
    max-width: none;
    height: 42px;
  }

  .header-actions {
    gap: 16px;
  }

  .cart-popup {
    right: -50px;
  }
}

/* SMALL MOBILE */
@media (max-width: 480px) {
  .promo-content {
    gap: 5px;
  }

  .promo-label {
    font-size: 11px;
  }

  .promo-offer {
    font-size: 10px;
  }

  .promo-offer strong {
    font-size: 17px;
  }

  .promo-button {
    padding: 8px 9px;
    font-size: 9px;
  }

  .top-content {
    flex-direction: column;
    justify-content: center;
    gap: 7px;
    padding-top: 9px;
    padding-bottom: 9px;
  }

  .top-content > p {
    text-align: center;
  }

  .top-right {
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .social-links {
    gap: 10px;
  }

  .header-content {
    gap: 12px;
  }

  .logo {
    font-size: 19px;
  }

  .header-actions {
    gap: 13px;
  }

  .header-actions svg {
    width: 21px;
    height: 21px;
  }

  .dropdown-menu {
    top: calc(100% + 5px);
  }

  .dropdown-option {
    font-size: 11px;
  }

  .signin-popup {
    padding: 30px 22px;
  }

  .signin-header h2 {
    font-size: 21px;
  }

  .cart-popup {
    width: 300px;
    right: -55px;
    padding: 0 15px 15px;
  }

  .cart-product img {
    width: 60px;
    height: 60px;
  }
}

/* FLAG IMAGE */
.selected-flag {
  width: 20px;
  height: 14px;
  object-fit: cover;
  border-radius: 2px;
}

.language-flag {
  width: 20px;
  height: 14px;
  object-fit: cover;
  border-radius: 2px;
  flex-shrink: 0;
}

</style>
