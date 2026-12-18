<script setup>
const news = [
  {
    id: 1,
    image: '/images/news/smartwatch.png',
    author: 'Kristin',
    date: '19Dec, 2013',
    comments: 453,
    title: 'Cras nisl dolor, accumsan et metus sit amet, vulputate condimentum dolor.',
    description: 'Maecenas sed enim ut sem tincidunt maximus. Sed euismod enim vitae libero faucibus, vitae interdum.'
  },
  {
    id: 2,
    image: '/images/news/motherboard.png',
    author: 'Robert',
    date: '28 Nov, 2015',
    comments: 738,
    title: 'Curabitur pulvinar quisquam lectus, non blandit erat mattis vitae.',
    description: 'Mauris sit amet erat sed neque efficitur tincidunt. Integer tincidunt neque at velit.'
  },
  {
    id: 3,
    image: '/images/news/smartphone.png',
    author: 'Ariene',
    date: '9 May, 2014',
    comments: 826,
    title: 'Curabitur massa orci, consectetur et blandit ac, auctor et tellus.',
    description: 'Pellentesque habitant morbi tristique senectus et netus. Sed posuere neque vitae ipsum.'
  }
]
</script>

<template>
  <section class="latest-news">
    <div class="news-container">

      <!-- SECTION TITLE -->
      <h2 class="news-heading">
        Latest News
      </h2>

      <!-- NEWS GRID -->
      <div class="news-grid">

        <article
          v-for="article in news"
          :key="article.id"
          class="news-card"
        >

          <!-- IMAGE -->
          <div class="news-image">
            <img
              :src="article.image"
              :alt="article.title"
            />
          </div>

          <!-- NEWS CONTENT -->
          <div class="news-content">

            <!-- METADATA -->
            <div class="news-meta">

              <span>
                <i class="fa-regular fa-user"></i>
                {{ article.author }}
              </span>

              <span>
                <i class="fa-regular fa-calendar"></i>
                {{ article.date }}
              </span>

              <span>
                <i class="fa-regular fa-comment"></i>
                {{ article.comments }}
              </span>

            </div>

            <!-- TITLE -->
            <h3>{{ article.title }}</h3>

            <!-- DESCRIPTION -->
            <p>{{ article.description }}</p>

            <!-- READ MORE -->
            <a href="/news" class="read-more">
              READ MORE
              <i class="fa-solid fa-arrow-right"></i>
            </a>

          </div>

        </article>

      </div>

    </div>
  </section>
</template>

<style scoped>

/* SECTION */
.latest-news {
  width: 100%;
  padding: 45px 0 50px;
  background: #f2f4f5;
  box-sizing: border-box;
}

/* CONTAINER */
.news-container {
  width: 100%;
  max-width: 1200px;
  padding: 0 20px;
  margin: 0 auto;
  box-sizing: border-box;
}

/* HEADING */
.news-heading {
  text-align: center;
  font-size: 22px;
  font-weight: 600;
  color: #191c1f;
  margin: 0 0 28px;
}

/* GRID */
.news-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}

/* CARD */
.news-card {
  min-width: 0;
  background: #ffffff;
  border: 1px solid #e5e5e5;
  transition: 0.3s;
}

.news-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 5px 18px rgba(0, 0, 0, 0.08);
}

/* IMAGE */
.news-image {
  width: 100%;
  height: 155px;
  overflow: hidden;
}

.news-image img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  transition: 0.3s;
}

.news-card:hover .news-image img {
  transform: scale(1.04);
}

/* CONTENT */
.news-content {
  padding: 15px;
}

/* METADATA */
.news-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}

.news-meta span {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #777777;
  font-size: 9px;
}

.news-meta i {
  color: #fa8232;
  font-size: 10px;
}

/* TITLE */
.news-content h3 {
  font-size: 14px;
  line-height: 1.5;
  font-weight: 600;
  color: #191c1f;
  margin: 0 0 9px;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* DESCRIPTION */
.news-content p {
  font-size: 10px;
  line-height: 1.7;
  color: #777777;
  margin: 0 0 13px;

  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* READ MORE */
.read-more {
  display: inline-flex;
  align-items: center;
  gap: 8px;

  color: #fa8232;
  font-size: 9px;
  font-weight: 600;
  text-decoration: none;
}

.read-more:hover {
  color: #e66c20;
}

.read-more i {
  font-size: 10px;
}

/* TABLET */
@media (max-width: 768px) {
  .news-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .news-container {
    padding: 0 20px;
  }

  .news-grid {
    grid-template-columns: 1fr;
  }

  .news-heading {
    font-size: 20px;
  }

  .news-image {
    height: 190px;
  }
}

</style>