
<script setup>
const blogPosts = [
  {
    id: 1,
    image: '/images/blog/grid-1.png',
    author: 'Cameron',
    date: '1 Feb, 2020',
    comments: '738',
    title: 'Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.',
    description: 'Mauris scelerisque odio id rutrum volutpat. Pellentesque urna odio, vulputate at tortor vitae, hendrerit blandit lorem.'
  },
  {
    id: 2,
    image: '/images/blog/grid-2.png',
    author: 'Floyd Miles',
    date: '17 Oct, 2020',
    comments: '826',
    title: 'Curabitur massa orci, consectetur et blandit ac, auctor et tellus.',
    description: 'Pellentesque vestibulum lorem vel gravida aliquam. Morbi porta, id suscipit mattis, risus augue condimentum purus.'
  },
  {
    id: 3,
    image: '/images/blog/grid-3.png',
    author: 'Marvin McKinney',
    date: '8 Sep, 2020',
    comments: '738',
    title: 'Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.',
    description: 'Mauris scelerisque odio id rutrum volutpat. Pellentesque urna odio, vulputate at tortor vitae, hendrerit blandit lorem.'
  },
  {
    id: 4,
    image: '/images/blog/grid-4.png',
    author: 'Darlene',
    date: '24 May, 2020',
    comments: '826',
    title: 'Curabitur massa orci, consectetur et blandit ac, auctor et tellus.',
    description: 'Pellentesque vestibulum lorem vel gravida aliquam. Morbi porta, id suscipit mattis, risus augue condimentum purus.'
  },
  {
    id: 5,
    image: '/images/blog/grid-5.png',
    author: 'Brooklyn Simmons',
    date: '21 Sep, 2020',
    comments: '738',
    title: 'Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.',
    description: 'Mauris scelerisque odio id rutrum volutpat. Pellentesque urna odio, vulputate at tortor vitae, hendrerit blandit lorem.'
  },
  {
    id: 6,
    image: '/images/blog/grid-6.png',
    author: 'Devon Lane',
    date: '22 Oct, 2020',
    comments: '826',
    title: 'Curabitur massa orci, consectetur et blandit ac, auctor et tellus.',
    description: 'Pellentesque vestibulum lorem vel gravida aliquam. Morbi porta, id suscipit mattis, risus augue condimentum purus.'
  },
  {
    id: 7,
    image: '/images/blog/grid-7.png',
    author: 'Bessie Cooper',
    date: '8 Sep, 2020',
    comments: '738',
    title: 'Curabitur pulvinar aliquam lectus, non blandit erat mattis vitae.',
    description: 'Mauris scelerisque odio id rutrum volutpat. Pellentesque urna odio, vulputate at tortor vitae, hendrerit blandit lorem.'
  },
  {
    id: 8,
    image: '/images/blog/grid-8.png',
    author: 'Kristin Watson',
    date: '1 Feb, 2020',
    comments: '826',
    title: 'Curabitur massa orci, consectetur et blandit ac, auctor et tellus.',
    description: 'Pellentesque vestibulum lorem vel gravida aliquam. Morbi porta, id suscipit mattis, risus augue condimentum purus.'
  }
]
</script>

<template>
  <section class="blog-post-grid">

    <article
      v-for="post in blogPosts"
      :key="post.id"
      class="blog-card"
    >

      <!-- BLOG IMAGE -->
      <div class="blog-image">
        <img
          :src="post.image"
          :alt="post.title"
          loading="lazy"
        />
      </div>

      <!-- BLOG INFORMATION -->
      <div class="blog-content">

        <!-- META -->
        <div class="blog-meta">

          <span>
            <i class="fa-regular fa-circle-user"></i>
            {{ post.author }}
          </span>

          <span>
            <i class="fa-regular fa-calendar"></i>
            {{ post.date }}
          </span>

          <span>
            <i class="fa-regular fa-message"></i>
            {{ post.comments }}
          </span>

        </div>

        <!-- TITLE -->
        <h3>
          {{ post.title }}
        </h3>

        <!-- DESCRIPTION -->
        <p>
          {{ post.description }}
        </p>

        <!-- READ MORE -->
       <NuxtLink to="/blog-details" class="read-more">
  READ MORE
  <i class="fa-solid fa-arrow-right"></i>
</NuxtLink>

      </div>

    </article>

  </section>
</template>

<style scoped>
.blog-post-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
  align-items: stretch;
}

/* BLOG CARD */
.blog-card {
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 16px;
  border: 1px solid #e5e7eb;
  border-radius: 3px;
  background: #ffffff;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.035);
}

/* IMAGE */
.blog-image {
  width: 100%;
  height: 160px;
  overflow: hidden;
  background: #f2f4f5;
}

.blog-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.blog-card:hover .blog-image img {
  transform: scale(1.04);
}

/* CONTENT */
.blog-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1;
  padding-top: 13px;
}

/* META */
.blog-meta {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-bottom: 9px;
}

.blog-meta span {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #5f6c72;
  font-size: 10px;
  white-space: nowrap;
}

.blog-meta i {
  color: #fa8232;
  font-size: 11px;
}

/* TITLE */
.blog-content h3 {
  margin: 0 0 9px;
  color: #191c1f;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.45;
}

/* DESCRIPTION */
.blog-content p {
  margin: 0 0 13px;
  color: #77878f;
  font-size: 11px;
  line-height: 1.55;
}

/* READ MORE */
.read-more {
  min-height: 34px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 0 14px;
  margin-top: auto;
  border: 1px solid #f3d7c3;
  border-radius: 2px;
  background: #ffffff;
  color: #fa8232;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
  text-decoration: none;
}

.read-more:hover {
  background: #fa8232;
  border-color: #fa8232;
  color: #ffffff;
}

/* TABLET */
@media (max-width: 768px) {
  .blog-post-grid {
    gap: 12px;
  }

  .blog-card {
    padding: 12px;
  }

  .blog-image {
    height: 140px;
  }

  .blog-meta {
    gap: 8px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .blog-post-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .blog-card {
    padding: 14px;
  }

  .blog-image {
    height: 190px;
  }

  .blog-content h3 {
    font-size: 14px;
  }

  .blog-content p {
    font-size: 12px;
  }
}
</style>
