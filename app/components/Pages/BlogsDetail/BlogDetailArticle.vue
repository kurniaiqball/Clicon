
<script setup>
const articleImages = [
  '/images/blog/article-1.png',
  '/images/blog/article-2.png'
]
</script>

<template>
  <article class="blog-detail-article">

    <!-- MAIN IMAGE -->
    <div class="main-image">
      <img
        src="/images/blog/main.png"
        alt="Blog article"
      />
    </div>

    <!-- ARTICLE CONTENT -->
    <div class="article-content">

      <!-- META -->
      <div class="article-meta">
        <span>
          <i class="fa-regular fa-folder"></i>
          Electronics
        </span>

        <span>
          <i class="fa-regular fa-user"></i>
          Marvin McKinney
        </span>

        <span>
          <i class="fa-regular fa-calendar"></i>
          8 Sep, 2020
        </span>

        <span>
          <i class="fa-regular fa-message"></i>
          738
        </span>
      </div>

      <!-- TITLE -->
      <h1>
        How artist collective Meow Wolf’s website complements their immersive venues
      </h1>

      <!-- AUTHOR AND SOCIAL -->
      <div class="author-social">

        <div class="author-info">
          <img
            src="/images/blog/author.png"
            alt="Cameron Williamson"
          />

          <span>Cameron Williamson</span>
        </div>

        <div class="social-links">
          <a href="#" class="social whatsapp" aria-label="WhatsApp">
            <i class="fa-brands fa-whatsapp"></i>
          </a>

          <a href="#" class="social facebook" aria-label="Facebook">
            <i class="fa-brands fa-facebook-f"></i>
          </a>

          <a href="#" class="social twitter" aria-label="Twitter">
            <i class="fa-brands fa-twitter"></i>
          </a>

          <a href="#" class="social linkedin" aria-label="LinkedIn">
            <i class="fa-brands fa-linkedin-in"></i>
          </a>

          <a href="#" class="social pinterest" aria-label="Pinterest">
            <i class="fa-brands fa-pinterest-p"></i>
          </a>

          <a href="#" class="social link" aria-label="Copy link">
            <i class="fa-solid fa-link"></i>
          </a>
        </div>

      </div>

      <!-- FIRST PARAGRAPH -->
      <p>
        Sed a laoreet erat, in vehicula erat. Vivamus a viverra ipsum,
        ut interdum tellus. Donec quis ex quis metus sodales facilisis
        ut nec ex. Ut commodo lacus vel odio venenatis, sit amet
        laoreet lacus cursus. Ut sodales laoreet dapibus.
      </p>

      <p>
        Aliquam nisi odio, sed blandit erat placerat sed. Mauris
        eleifend, magna in convallis congue, orci est fermentum leo,
        sit tincidunt massa ligula semper dolor.
      </p>

      <!-- QUOTE -->
      <blockquote class="article-quote">
        <span class="quote-icon">“</span>

        <p>
          Vintage meets vogue is the only way to describe this serif
          typeface. New World encompasses the modern high-fashion
          aesthetic of the 1960s with a commercial take.
        </p>
      </blockquote>

      <!-- ARTICLE PARAGRAPHS -->
      <p>
        Mauris fermentum faucibus risus a efficitur. Morbi sit amet
        arcu turpis. Ut nisl velit, mattis at augue vel, molestie
        egestas justo. Aliquam elementum nibh neque, eu ornare nunc
        feugiat sed. Aliquam erat volutpat.
      </p>

      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        Sed iaculis nunc urna, id lobortis id dapibus et. Etiam
        ultricies leo justo, nec vehicula augue auctor et.
        Sed finibus volutpat dui.
      </p>

      <!-- TWO ARTICLE IMAGES -->
      <div class="article-images">

        <img
          v-for="(image, index) in articleImages"
          :key="index"
          :src="image"
          :alt="`Article image ${index + 1}`"
          loading="lazy"
        />

      </div>

      <!-- LAST PARAGRAPH -->
      <p>
        Praesent pulvinar quam at aliquet sagittis. Quisque laoreet
        luctus bibendum. Aenean in dignissim orci. Suspendisse at
        augue eget neque dictum vestibulum eu ac orci. Integer
        imperdiet lectus nec urna mollis euismod.
      </p>

    </div>

  </article>
</template>

<style scoped>
.blog-detail-article {
  width: 100%;
  min-width: 0;
}

/* MAIN IMAGE */
.main-image {
  width: 100%;
  height: 430px;
  overflow: hidden;
  background: #f2f4f5;
}

.main-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* CONTENT */
.article-content {
  width: 100%;
  padding-top: 20px;
}

/* META */
.article-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 12px;
}

.article-meta span {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #5f6c72;
  font-size: 11px;
}

.article-meta i {
  color: #fa8232;
}

/* TITLE */
.article-content h1 {
  margin: 0 0 15px;
  color: #191c1f;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.35;
}

/* AUTHOR AND SOCIAL */
.author-social {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 20px;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 9px;
}

.author-info img {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  object-fit: cover;
}

.author-info span {
  color: #475156;
  font-size: 11px;
  font-weight: 500;
}

/* SOCIAL */
.social-links {
  display: flex;
  align-items: center;
  gap: 6px;
}

.social {
  width: 27px;
  height: 27px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #ffffff;
  font-size: 12px;
  text-decoration: none;
}

.whatsapp {
  background: #20c76a;
}

.facebook {
  background: #4267b2;
}

.twitter {
  background: #1da1f2;
}

.linkedin {
  background: #0877a9;
}

.pinterest {
  background: #bd081c;
}

.link {
  background: #929fa5;
}

/* PARAGRAPH */
.article-content > p {
  margin: 0 0 13px;
  color: #5f6c72;
  font-size: 12px;
  line-height: 1.65;
  text-align: justify;
}

/* QUOTE */
.article-quote {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 18px 0;
  padding: 20px;
  border-left: 3px solid #fa8232;
  background: #fff5ef;
}

.quote-icon {
  color: #fa8232;
  font-family: Georgia, serif;
  font-size: 48px;
  line-height: 1;
}

.article-quote p {
  margin: 0;
  color: #475156;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.5;
}

/* ARTICLE IMAGES */
.article-images {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
  margin: 18px 0;
}

.article-images img {
  width: 100%;
  height: 240px;
  display: block;
  object-fit: cover;
}

/* TABLET */
@media (max-width: 768px) {
  .main-image {
    height: 330px;
  }

  .article-content h1 {
    font-size: 23px;
  }

  .article-images img {
    height: 200px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .main-image {
    height: 230px;
  }

  .article-content h1 {
    font-size: 21px;
  }

  .article-meta {
    gap: 9px;
  }

  .author-social {
    align-items: flex-start;
    flex-direction: column;
  }

  .article-images {
    grid-template-columns: 1fr;
  }

  .article-images img {
    height: 220px;
  }

  .article-quote {
    padding: 15px;
  }
}
</style>
