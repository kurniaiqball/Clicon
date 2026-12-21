
<script setup>
const features = [
  'Great 24/7 customer services.',
  '600+ Dedicated employee.',
  '50+ Branches all over the world.',
  'Over 1 Million Electronics Products'
]
</script>

<template>
  <section class="about-hero">
    <div class="about-container">

      <!-- LEFT CONTENT -->
      <div class="about-info">

        <span class="about-label">
          WHO WE ARE
        </span>

        <h1>
          Kinbo - largest electronics
          retail shop in the world.
        </h1>

        <p class="about-description">
          Pellentesque ultrices, dui vel hendrerit iaculis, ipsum velit
          vestibulum risus, ac tincidunt diam lectus id magna. Praesent
          maximus lobortis neque sit amet rhoncus. Nullam tempus lectus
          a dui aliquet, non ultricies nibh elementum. Nulla ac nulla dolor.
        </p>

        <!-- FEATURES -->
        <ul class="about-features">
          <li
            v-for="feature in features"
            :key="feature"
          >
            <i class="fa-solid fa-check-double"></i>
            <span>{{ feature }}</span>
          </li>
        </ul>

      </div>

      <!-- RIGHT IMAGE -->
      <div class="about-image">
        <img
          src="/images/about/about-hero.png"
          alt="Clicon About Us"
        >
      </div>

    </div>
  </section>
</template>

<style scoped>

/* SECTION */
.about-hero {
  width: 100%;
  padding: 45px 0 60px;
  background: #ffffff;
  box-sizing: border-box;
}

/* CONTAINER */
.about-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;

  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 55px;

  box-sizing: border-box;
}

/* LEFT CONTENT */
.about-info {
  width: 100%;
  min-width: 0;
}

/* LABEL */
.about-label {
  display: inline-block;
  padding: 5px 10px;
  margin-bottom: 10px;

  background: #2da5e9;
  color: #ffffff;

  font-size: 10px;
  font-weight: 600;
}

/* TITLE */
.about-info h1 {
  max-width: 430px;
  margin: 0 0 15px;

  color: #191c1f;
  font-size: 25px;
  line-height: 1.3;
  font-weight: 600;
}

/* DESCRIPTION */
.about-description {
  max-width: 440px;
  margin: 0 0 18px;

  color: #5f6c72;
  font-size: 11px;
  line-height: 1.65;
}

/* FEATURES */
.about-features {
  display: flex;
  flex-direction: column;
  gap: 10px;

  margin: 0;
  padding: 0;
  list-style: none;
}

.about-features li {
  display: flex;
  align-items: center;
  gap: 9px;

  color: #191c1f;
  font-size: 11px;
}

.about-features li i {
  color: #36a852;
  font-size: 11px;
}

/* RIGHT IMAGE */
.about-image {
  width: 100%;
  height: 340px;
  overflow: hidden;
  border-radius: 3px;
}

.about-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* TABLET */
@media (max-width: 900px) {
  .about-container {
    gap: 30px;
  }

  .about-info h1 {
    font-size: 22px;
  }

  .about-image {
    height: 290px;
  }
}

/* MOBILE */
@media (max-width: 600px) {
  .about-hero {
    padding: 35px 0 40px;
  }

  .about-container {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .about-info h1 {
    max-width: 100%;
    font-size: 23px;
  }

  .about-description {
    max-width: 100%;
  }

  .about-image {
    height: 250px;
  }
}

</style>