
<script setup>
const searchKeyword = ref('')
</script>

<template>
  <section class="customer-support-hero">

    <!-- BREADCRUMB -->
    <div class="breadcrumb-section">
      <div class="container breadcrumb">
        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span>Customer Support</span>
      </div>
    </div>

    <!-- HERO CONTENT -->
    <div class="container hero-container">

      <!-- LEFT CONTENT -->
      <div class="hero-content">

        <span class="hero-label">
          HELP CENTER
        </span>

        <h1>How we can help you!</h1>

        <!-- SEARCH FORM -->
        <form class="support-search" @submit.prevent>

          <div class="support-search-input">
            <i class="fa-solid fa-magnifying-glass"></i>

            <input
              v-model="searchKeyword"
              type="text"
              placeholder="Enter your question or keyword"
            />
          </div>

          <button
            type="submit"
            class="support-search-button"
          >
            <span>SEARCH</span>
          </button>

        </form>

      </div>

      <!-- RIGHT IMAGE -->
      <div class="hero-image">
        <img
          src="/images/cs.png"
          alt="Customer Support"
        />
      </div>

    </div>

  </section>
</template>

<style scoped>


/* =================================
   MAIN SECTION
================================= */

.customer-support-hero {
  width: 100%;
  background: #ffffff;
  overflow: hidden;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  box-sizing: border-box;
}

/* =================================
   BREADCRUMB
================================= */

.breadcrumb-section {
  width: 100%;
  background: #f2f4f5;
}

.breadcrumb {
  min-height: 44px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.breadcrumb a {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #5f6c72;
  text-decoration: none;
  transition: color 0.2s ease;
}

.breadcrumb a:hover,
.breadcrumb span {
  color: #2da5e7;
}

.separator {
  font-size: 10px;
  color: #929fa5;
}

/* =================================
   HERO LAYOUT
================================= */

.hero-container {
  min-height: 340px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 30px;
  padding-top: 30px;
  padding-bottom: 30px;
  box-sizing: border-box;
}

/* =================================
   LEFT CONTENT
================================= */

.hero-content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
}

.hero-label {
  display: inline-block;
  background: #f7e24b;
  color: #191c1f;
  font-size: 12px;
  font-weight: 600;
  padding: 9px 15px;
  margin-bottom: 15px;
}

.hero-content h1 {
  font-size: 30px;
  font-weight: 600;
  line-height: 1.3;
  color: #191c1f;
  margin: 0 0 25px;
}

/* =================================
   SEARCH FORM
================================= */

.support-search {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: stretch;

  width: 100%;
  max-width: 500px;
  height: 58px;

  padding: 5px;
  margin: 0;
  gap: 0;

  box-sizing: border-box;
  border: 1px solid #e5e7eb;
  background: #ffffff;
}

/* =================================
   SEARCH INPUT
================================= */

.support-search-input {
  display: flex;
  flex: 1 1 auto;
  align-items: center;

  width: auto;
  min-width: 0;
  height: 100%;

  gap: 12px;
  padding: 0 14px;

  box-sizing: border-box;
}

.support-search-input i {
  flex-shrink: 0;
  color: #fa8232;
  font-size: 19px;
}

.support-search-input input {
  display: block;
  flex: 1 1 auto;

  width: 100%;
  min-width: 0;
  height: 100%;

  padding: 0;
  margin: 0;

  border: none;
  outline: none;
  box-shadow: none;

  background: transparent;
  color: #191c1f;

  font-family: inherit;
  font-size: 14px;
  font-weight: 400;

  box-sizing: border-box;
}

.support-search-input input::placeholder {
  color: #929fa5;
  opacity: 1;
}

/* =================================
   SEARCH BUTTON
================================= */

.support-search button.support-search-button {
  display: flex;
  flex: 0 0 110px;

  width: 110px;
  min-width: 110px;
  max-width: 110px;
  height: 100%;

  align-items: center;
  justify-content: center;

  padding: 0;
  margin: 0;

  box-sizing: border-box;

  background: #fa8232;
  border: none;
  border-radius: 0;

  color: #ffffff;

  font-family: Arial, sans-serif;
  font-size: 12px;
  font-weight: 700;

  line-height: 1;
  text-align: center;
  text-indent: 0;
  text-transform: uppercase;
  white-space: nowrap;

  visibility: visible;
  opacity: 1;

  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;

  transition: background 0.2s ease;
}

.support-search button.support-search-button span {
  display: inline-block;

  color: #ffffff;
  font-size: 12px;
  font-weight: 700;

  line-height: 1;
  white-space: nowrap;

  visibility: visible;
  opacity: 1;
}

.support-search button.support-search-button:hover {
  background: #e87528;
}

.support-search button.support-search-button:active {
  background: #d96820;
}

/* =================================
   HERO IMAGE
================================= */

.hero-image {
  width: 100%;
  height: 300px;

  display: flex;
  justify-content: center;
  align-items: center;

  overflow: visible;
}

.hero-image img {
  display: block;

  width: 100%;
  height: 100%;
  max-width: 100%;

  object-fit: contain;
  object-position: center;
}

/* =================================
   TABLET
================================= */

@media (max-width: 768px) {

  .hero-container {
    grid-template-columns: 1fr;
    gap: 20px;

    min-height: auto;

    padding-top: 35px;
    padding-bottom: 25px;
  }

  .hero-content {
    width: 100%;
  }

  .hero-content h1 {
    font-size: 26px;
  }

  .support-search {
    max-width: 500px;
  }

  .hero-image {
    height: 260px;
  }

  .hero-image img {
    width: 100%;
  }

}

/* =================================
   MOBILE
================================= */

@media (max-width: 480px) {

  .container {
    padding-left: 15px;
    padding-right: 15px;
  }

  .breadcrumb {
    min-height: 40px;
    font-size: 12px;
    gap: 8px;
  }

  .hero-container {
    padding-top: 30px;
    padding-bottom: 20px;
    gap: 15px;
  }

  .hero-label {
    font-size: 11px;
    padding: 8px 12px;
    margin-bottom: 12px;
  }

  .hero-content h1 {
    font-size: 22px;
    margin-bottom: 20px;
  }

  /* SEARCH */

  .support-search {
    width: 100%;
    max-width: 100%;
    height: 52px;
    padding: 4px;
  }

  .support-search-input {
    gap: 8px;
    padding: 0 8px;
  }

  .support-search-input i {
    font-size: 15px;
  }

  .support-search-input input {
    font-size: 11px;
  }

  .support-search button.support-search-button {
    flex: 0 0 85px;

    width: 85px;
    min-width: 85px;
    max-width: 85px;

    font-size: 11px;
  }

  .support-search button.support-search-button span {
    font-size: 11px;
  }

  /* IMAGE */

  .hero-image {
    height: 210px;
  }

  .hero-image img {
    width: 100%;
  }

}

/* =================================
   EXTRA SMALL MOBILE
================================= */

@media (max-width: 360px) {

  .hero-content h1 {
    font-size: 20px;
  }

  .support-search-input {
    gap: 6px;
    padding: 0 6px;
  }

  .support-search-input input {
    font-size: 10px;
  }

  .support-search button.support-search-button {
    flex-basis: 75px;
    width: 75px;
    min-width: 75px;
    max-width: 75px;
  }

  .support-search button.support-search-button span {
    font-size: 10px;
  }

}


</style>
