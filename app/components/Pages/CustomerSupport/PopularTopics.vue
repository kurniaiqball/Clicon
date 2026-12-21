
<script setup>
const topics = [
  {
    title: 'How do I return my item?',
    highlight: false
  },
  {
    title: 'What is the Delivery Timelines?',
    highlight: false
  },
  {
    title: 'How to cancel Clicon Order.',
    highlight: false
  },
  {
    title: 'What is Clicons Returns Policy?',
    highlight: true
  },
  {
    title: 'What is Discover Your Daraz Campaign 2022?',
    highlight: false
  },
  {
    title: 'Ask the Digital and Device Community',
    highlight: false
  },
  {
    title: 'How long is the refund process?',
    highlight: false
  },
  {
    title: 'What is the Voucher & Gift Offer in this Campaign?',
    highlight: false
  },
  {
    title: 'How to change my shop name?',
    highlight: false
  }
]
</script>

<template>
  <section class="popular-topics">
    <div class="container">

      <h2>Popular Topics</h2>

      <div class="topics-grid">

        <div
          v-for="(topic, index) in topics"
          :key="index"
          class="topic-item"
          :class="{ highlight: topic.highlight }"
        >
          <span class="topic-dot">•</span>

          <span class="topic-title">
            {{ topic.title }}
          </span>
        </div>

      </div>

    </div>
  </section>
</template>

<style scoped>
.popular-topics {
  width: 100%;
  padding: 45px 0 48px;
  background: #ffffff;
  border-bottom: 1px solid #eeeeee;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* TITLE */
.popular-topics h2 {
  text-align: center;
  font-size: 19px;
  font-weight: 600;
  color: #191c1f;
  margin: 0 0 28px;
}

/* GRID */
.topics-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  column-gap: 35px;
  row-gap: 15px;
}

/* TOPIC */
.topic-item {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: #191c1f;
  font-size: 13px;
  line-height: 1.5;
}

.topic-dot {
  color: #5f6c72;
  font-size: 15px;
  line-height: 1.2;
}

.topic-title {
  transition: color 0.2s ease;
}

.topic-item.highlight .topic-dot,
.topic-item.highlight .topic-title {
  color: #fa8232;
}

/* HOVER */
.topic-item:hover .topic-title {
  color: #fa8232;
}

/* TABLET */
@media (max-width: 768px) {
  .topics-grid {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 20px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .popular-topics {
    padding: 35px 0;
  }

  .topics-grid {
    grid-template-columns: 1fr;
    row-gap: 13px;
  }

  .popular-topics h2 {
    font-size: 18px;
  }
}
</style>
