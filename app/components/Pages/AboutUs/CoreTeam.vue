
<script setup>
const teamMembers = [
  {
    name: 'Kevin Gilbert',
    role: 'Chief Executive Officer',
    image: '/images/about/tim-1.png'
  },
  {
    name: 'Kevin Gilbert',
    role: 'Assistant of CEO',
    image: '/images/about/tim-2.png'
  },
  {
    name: 'Kevin Gilbert',
    role: 'Head of Designer',
    image: '/images/about/tim-3.png'
  },
  {
    name: 'Kevin Gilbert',
    role: 'UX Designer',
    image: '/images/about/tim-4.png'
  },
  {
    name: 'Kevin Gilbert',
    role: 'Product Designer',
    image: '/images/about/tim-5.png'
  },
  {
    name: 'Kevin Gilbert',
    role: 'Head of Development',
    image: '/images/about/tim-6.png'
  },
  {
    name: 'Kevin Gilbert',
    role: 'Design Engineer',
    image: '/images/about/tim-7.png'
  },
  {
    name: 'Kevin Gilbert',
    role: 'UI Designer',
    image: '/images/about/tim-8.png'
  }
]
</script>

<template>
  <section class="team-section">
    <div class="team-container">

      <!-- SECTION TITLE -->
      <h2 class="team-title">
        Our core team member
      </h2>

      <!-- TEAM GRID -->
      <div class="team-grid">

        <div
          v-for="(member, index) in teamMembers"
          :key="index"
          class="team-card"
        >

          <!-- MEMBER IMAGE -->
          <div class="team-image">
            <img
              :src="member.image"
              :alt="member.name"
              loading="lazy"
            >
          </div>

          <!-- MEMBER INFO -->
          <div class="team-info">
            <h3>{{ member.name }}</h3>
            <p>{{ member.role }}</p>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<style scoped>

/* SECTION */
.team-section {
  width: 100%;
  padding: 35px 0 45px;
  background: #ffffff;
  border-top: 1px solid #eeeeee;
  box-sizing: border-box;
}

/* CONTAINER */
.team-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  box-sizing: border-box;
}

/* TITLE */
.team-title {
  margin: 0 0 28px;
  text-align: center;

  color: #191c1f;
  font-size: 20px;
  font-weight: 600;
  line-height: 1.4;
}

/* TEAM GRID */
.team-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

/* TEAM CARD */
.team-card {
  min-width: 0;
  min-height: 68px;

  display: flex;
  align-items: center;
  gap: 10px;

  padding: 9px 12px;

  border: 1px solid #e5e5e5;
  background: #ffffff;

  box-sizing: border-box;
  transition: border-color 0.25s ease;
}

.team-card:hover {
  border-color: #fa8232;
}

/* MEMBER IMAGE */
.team-image {
  width: 38px;
  height: 38px;
  flex-shrink: 0;

  overflow: hidden;
  border-radius: 50%;
  background: #f1f1f1;
}

.team-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* MEMBER INFO */
.team-info {
  min-width: 0;
}

.team-info h3 {
  margin: 0 0 5px;

  color: #191c1f;
  font-size: 10px;
  font-weight: 600;
  line-height: 1.3;
}

.team-info p {
  margin: 0;

  color: #5f6c72;
  font-size: 9px;
  font-weight: 400;
  line-height: 1.4;
}

/* TABLET */
@media (max-width: 900px) {
  .team-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .team-section {
    padding: 30px 0 35px;
  }

  .team-title {
    font-size: 18px;
    margin-bottom: 22px;
  }

  .team-grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .team-card {
    min-height: 72px;
  }

  .team-image {
    width: 42px;
    height: 42px;
  }

  .team-info h3 {
    font-size: 11px;
  }

  .team-info p {
    font-size: 10px;
  }
}

</style>
