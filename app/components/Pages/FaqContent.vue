
<script setup>
import { ref } from 'vue'

const activeFaq = ref(1)

const faqs = [
  {
    question: 'Suspendisse ultrices pharetra libero sed interdum.',
    answer: `Nulla malesuada iaculis nisi, vitae sagittis lacus laoreet in. Morbi aliquet pulvinar orci non vulputate. Donec aliquet ullamcorper gravida. Interdum et malesuada fames ac ante ipsum primis in faucibus. Sed molestie accumsan dui, non iaculis magna mattis id. Ut consectetur massa at viverra euismod. Interdum et malesuada fames ac ante ipsum primis in faucibus. Praesent eget sem purus.`,
    points: []
  },
  {
    question: 'Fusce molestie condimentum facilisis.',
    answer: `Nulla malesuada iaculis nisi, vitae sagittis lacus laoreet in. Morbi aliquet pulvinar orci non vulputate. Donec aliquet ullamcorper gravida. Interdum et malesuada fames ac ante ipsum primis in faucibus. Sed molestie accumsan dui, non iaculis magna mattis id. Ut consectetur massa at viverra euismod. Interdum et malesuada fames ac ante ipsum primis in faucibus. Praesent eget sem purus.`,
    points: [
      'Vivamus sed est non arcu porta aliquet et vitae nulla.',
      'Integer et lacus vitae justo fermentum rutrum. In nec ultrices massa.',
      'Proin blandit nunc risus, at semper turpis sagittis nec.',
      'Quisque ut dolor erat.'
    ]
  },
  {
    question: 'Quisque quis nunc quis urna tempor lobortis vel non orci.',
    answer: `Nulla malesuada iaculis nisi, vitae sagittis lacus laoreet in. Morbi aliquet pulvinar orci non vulputate. Donec aliquet ullamcorper gravida.`,
    points: []
  },
  {
    question: 'Donec rutrum ultrices ante nec malesuada. In accumsan eget nisi a rhoncus.',
    answer: `Interdum et malesuada fames ac ante ipsum primis in faucibus. Sed molestie accumsan dui, non iaculis magna mattis id.`,
    points: []
  },
  {
    question: 'Nulla sed sapien maximus, faucibus massa vitae.',
    answer: `Praesent eget sem purus. Nulla malesuada iaculis nisi, vitae sagittis lacus laoreet in.`,
    points: []
  }
]
</script>

<template>
  <div class="faq-page">

    <!-- BREADCRUMB -->
    <div class="breadcrumb">
      <div class="container breadcrumb-content">

        <NuxtLink to="/">
          <i class="fa-solid fa-house"></i>
          Home
        </NuxtLink>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span>Pages</span>

        <i class="fa-solid fa-chevron-right separator"></i>

        <span class="current">FAQs</span>

      </div>
    </div>

    <!-- MAIN CONTENT -->
    <main class="main-content">
      <div class="container faq-layout">

        <!-- FAQ LEFT -->
        <section class="faq-section">

          <h1>Frequently Asked Questions</h1>

          <div class="faq-list">

            <div
              v-for="(faq, index) in faqs"
              :key="index"
              class="faq-item"
              :class="{ 'faq-active': activeFaq === index }"
            >

              <!-- QUESTION -->
              <button
                type="button"
                class="faq-question"
                @click="activeFaq = activeFaq === index ? null : index"
              >
                <span>{{ faq.question }}</span>

                <i
                  :class="activeFaq === index
                    ? 'fa-solid fa-minus'
                    : 'fa-solid fa-plus'"
                ></i>
              </button>

              <!-- ANSWER -->
              <div
                v-if="activeFaq === index"
                class="faq-answer"
              >
                <p>{{ faq.answer }}</p>

                <ul v-if="faq.points.length">
                  <li
                    v-for="(point, pointIndex) in faq.points"
                    :key="pointIndex"
                  >
                    {{ point }}
                  </li>
                </ul>
              </div>

            </div>

          </div>

        </section>

        <!-- SUPPORT FORM RIGHT -->
        <aside class="support-card">

          <h2>Don’t find your answer, Ask for support.</h2>

          <p class="support-description">
            Interdum et malesuada fames ac ante ipsum primis in faucibus.
            Sed molestie accumsan dui, non iaculis primis in faucibus
            raesent eget sem purus.
          </p>

          <form class="support-form" @submit.prevent>

            <input
              type="email"
              placeholder="Email address"
            >

            <input
              type="text"
              placeholder="Subject"
            >

            <textarea
              placeholder="Message (Optional)"
              rows="4"
            ></textarea>

            <button type="submit" class="send-button">
              SEND MESSAGE
              <i class="fa-solid fa-arrow-right"></i>
            </button>

          </form>

        </aside>

      </div>
    </main>

  </div>
</template>

<style scoped>

/* =================================
   GENERAL
================================= */

.faq-page,
.faq-page *,
.faq-page *::before,
.faq-page *::after {
  box-sizing: border-box;
}

.faq-page {
  width: 100%;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
}

.container {
  width: 100%;
  max-width: 1114px;
  margin: 0 auto;
  padding: 0 20px;
}

/* =================================
   BREADCRUMB
================================= */

.breadcrumb {
  width: 100%;
  height: 51px;
  background: #f2f4f5;
}

.breadcrumb-content {
  height: 100%;
  display: flex;
  align-items: center;
  gap: 10px;
  color: #5f6c72;
  font-size: 10px;
}

.breadcrumb-content a {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #5f6c72;
  text-decoration: none;
}

.breadcrumb-content a:hover {
  color: #fa8232;
}

.separator {
  font-size: 8px;
  color: #929fa5;
}

.current {
  color: #2da5e7;
}

/* =================================
   MAIN CONTENT
================================= */

.main-content {
  width: 100%;
  padding: 50px 0;
}

.faq-layout {
  display: grid;
  grid-template-columns: minmax(0, 532px) 297px;
  justify-content: space-between;
  align-items: start;
  gap: 40px;
}

/* =================================
   FAQ SECTION
================================= */

.faq-section {
  width: 100%;
}

.faq-section h1 {
  margin: 0 0 27px;
  color: #191c1f;
  font-size: 23px;
  font-weight: 600;
  line-height: 1.3;
}

.faq-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.faq-item {
  width: 100%;
  border: 1px solid #e4e7e9;
  border-radius: 3px;
  background: #ffffff;
  overflow: hidden;
}

.faq-question {
  width: 100%;
  min-height: 44px;
  padding: 0 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  border: none;
  background: #ffffff;
  color: #191c1f;
  text-align: left;
  font-family: Arial, sans-serif;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}

.faq-question span {
  line-height: 1.5;
}

.faq-question i {
  flex-shrink: 0;
  color: #929fa5;
  font-size: 11px;
}

.faq-active {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.07);
}

.faq-active .faq-question {
  min-height: 44px;
  background: #fa8232;
  color: #ffffff;
  font-weight: 600;
}

.faq-active .faq-question i {
  color: #ffffff;
}

.faq-answer {
  padding: 17px 16px 14px;
  color: #5f6c72;
  font-size: 10px;
  line-height: 1.55;
}

.faq-answer p {
  margin: 0 0 9px;
}

.faq-answer ul {
  margin: 0;
  padding-left: 15px;
}

.faq-answer li {
  margin-bottom: 5px;
}

.faq-answer li:last-child {
  margin-bottom: 0;
}

/* =================================
   SUPPORT CARD
================================= */

.support-card {
  width: 100%;
  padding: 22px 23px;
  background: #fff5cc;
  border-radius: 3px;
}

.support-card h2 {
  margin: 0 0 10px;
  color: #191c1f;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
}

.support-description {
  margin: 0 0 16px;
  color: #5f6c72;
  font-size: 10px;
  line-height: 1.5;
}

/* =================================
   SUPPORT FORM
================================= */

.support-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.support-form input,
.support-form textarea {
  display: block;
  width: 100%;
  min-width: 0;
  padding: 0 10px;
  border: 1px solid #f0e9c7;
  border-radius: 1px;
  outline: none;
  background: #ffffff;
  color: #191c1f;
  font-family: Arial, sans-serif;
  font-size: 10px;
}

.support-form input {
  height: 31px;
}

.support-form textarea {
  height: 61px;
  padding-top: 10px;
  resize: none;
}

.support-form input::placeholder,
.support-form textarea::placeholder {
  color: #929fa5;
}

.support-form input:focus,
.support-form textarea:focus {
  border-color: #2da5e7;
}

/* SEND BUTTON */
.send-button {
  width: fit-content;
  min-width: 134px;
  height: 34px;
  margin-top: 7px;
  padding: 0 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  border: none;
  border-radius: 1px;
  background: #fa8232;
  color: #ffffff;
  font-family: Arial, sans-serif;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s ease;
}

.send-button:hover {
  background: #e87527;
}

/* =================================
   RESPONSIVE
================================= */

@media (max-width: 900px) {
  .faq-layout {
    grid-template-columns: minmax(0, 1fr) 280px;
    gap: 25px;
  }
}

@media (max-width: 650px) {
  .main-content {
    padding: 35px 0;
  }

  .faq-layout {
    grid-template-columns: 1fr;
    gap: 30px;
  }

  .faq-section h1 {
    font-size: 21px;
    margin-bottom: 20px;
  }

  .support-card {
    max-width: 100%;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 15px;
  }

  .breadcrumb-content {
    gap: 8px;
    font-size: 9px;
  }

  .faq-question {
    padding: 0 12px;
    font-size: 11px;
  }

  .faq-answer {
    padding: 14px 12px;
    font-size: 10px;
  }

  .support-card {
    padding: 20px;
  }
}

</style>
