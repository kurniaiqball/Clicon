
<script setup>
const fullName = ref('')
const email = ref('')
const description = ref('')

const comments = ref([
  {
    id: 1,
    name: 'Annette Black',
    date: '26 Apr, 2021',
    image: '/images/blog/comment-1.png',
    text: 'In a nisi commodo, porttitor ligula consequat, tincidunt dui. Nulla volutpat, metus eu aliquam malesuada, elit libero venenatis urna.'
  },
  {
    id: 2,
    name: 'Devon Lane',
    date: '24 Apr, 2021',
    image: '/images/blog/comment-2.png',
    text: 'Quisque eget tortor lobortis, facilisis metus eu, elementum est. Nunc sit amet consectetur, sit amet egestas.'
  },
  {
    id: 3,
    name: 'Jacob Jones',
    date: '20 Apr, 2021',
    image: '/images/blog/comment-3.png',
    text: 'Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.'
  },
  {
    id: 4,
    name: 'Jane Cooper',
    date: '16 Apr, 2021',
    image: '/images/blog/comment-4.png',
    text: 'Pellentesque feugiat, nibh vel vehicula pretium, nibh nibh bibendum elit, a volutpat arcu dui nec orci.'
  },
  {
    id: 5,
    name: 'Darrell Steward',
    date: '7 Apr, 2021',
    image: '/images/blog/comment-5.png',
    text: 'Nulla molestie interdum ultricies.'
  }
])

const extraComments = [
  {
    id: 6,
    name: 'Robert Fox',
    date: '5 Apr, 2021',
    image: '/images/blog/comment-1.png',
    text: 'Great article! Thanks for sharing this information.'
  },
  {
    id: 7,
    name: 'Leslie Alexander',
    date: '2 Apr, 2021',
    image: '/images/blog/comment-2.png',
    text: 'Very interesting discussion. Looking forward to more articles.'
  }
]

const showMore = ref(false)

const visibleComments = computed(() => {
  return showMore.value
    ? [...comments.value, ...extraComments]
    : comments.value
})

const postComment = () => {
  if (!fullName.value.trim() || !email.value.trim() || !description.value.trim()) {
    return
  }

  comments.value.unshift({
    id: Date.now(),
    name: fullName.value,
    date: 'Just now',
    image: '/images/blog/author.png',
    text: description.value
  })

  fullName.value = ''
  email.value = ''
  description.value = ''
}

</script>

<template>
  <section class="blog-comments">

    <!-- COMMENT FORM -->
    <div class="comment-form-section">

      <h2>Leave a Comments</h2>

      <form class="comment-form" @submit.prevent="postComment">

        <!-- NAME AND EMAIL -->
        <div class="form-row">

          <div class="form-group">
            <label for="full-name">Full Name</label>

            <input
              id="full-name"
              v-model="fullName"
              type="text"
              placeholder="Full Name"
            />
          </div>

          <div class="form-group">
            <label for="email-address">Email Address</label>

            <input
              id="email-address"
              v-model="email"
              type="email"
              placeholder="Email Address"
            />
          </div>

        </div>

        <!-- DESCRIPTION -->
        <div class="form-group description-group">
          <label for="comment-description">Description</label>

          <textarea
            id="comment-description"
            v-model="description"
            placeholder="What's your thought about this blog..."
          ></textarea>
        </div>

        <!-- SUBMIT -->
        <button type="submit" class="post-button">
          POST COMMENTS
        </button>

      </form>

    </div>

    <!-- COMMENTS LIST -->
    <div class="comments-list-section">

      <h2>Comments</h2>

      <div class="comments-list">

        <article
          v-for="comment in visibleComments"
          :key="comment.id"
          class="comment-item"
        >

          <img
            class="comment-avatar"
            :src="comment.image"
            :alt="comment.name"
          />

          <div class="comment-content">

            <div class="comment-heading">
              <h3>{{ comment.name }}</h3>
              <span>{{ comment.date }}</span>
            </div>

            <p>{{ comment.text }}</p>

          </div>

        </article>

      </div>

      <!-- LOAD MORE -->
      <button
        v-if="!showMore"
        class="load-more-button"
        @click="showMore = true"
      >
        <i class="fa-solid fa-arrows-rotate"></i>
        LOAD MORE
      </button>

    </div>

  </section>
</template>

<style scoped>
.blog-comments {
  width: 100%;
  margin-top: 35px;
}

/* SECTION TITLE */
.blog-comments h2 {
  margin: 0 0 17px;
  color: #191c1f;
  font-size: 15px;
  font-weight: 600;
}

/* FORM */
.comment-form {
  width: 100%;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-bottom: 13px;
}

.form-group label {
  color: #475156;
  font-size: 11px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  border: 1px solid #e5e7eb;
  outline: none;
  background: #ffffff;
  color: #191c1f;
  font-family: inherit;
  font-size: 11px;
}

.form-group input {
  height: 38px;
  padding: 0 10px;
}

.form-group textarea {
  min-height: 110px;
  padding: 12px;
  resize: vertical;
}

.form-group input:focus,
.form-group textarea:focus {
  border-color: #fa8232;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #929fa5;
}

/* POST BUTTON */
.post-button {
  height: 36px;
  padding: 0 17px;
  border: none;
  background: #fa8232;
  color: #ffffff;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.post-button:hover {
  background: #e96f20;
}

/* COMMENTS LIST */
.comments-list-section {
  margin-top: 35px;
}

.comments-list {
  display: flex;
  flex-direction: column;
}

/* COMMENT ITEM */
.comment-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid #e5e7eb;
}

.comment-avatar {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  border-radius: 50%;
  object-fit: cover;
}

.comment-content {
  flex: 1;
  min-width: 0;
}

.comment-heading {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 5px;
}

.comment-heading h3 {
  margin: 0;
  color: #191c1f;
  font-size: 11px;
  font-weight: 600;
}

.comment-heading span {
  color: #929fa5;
  font-size: 10px;
}

.comment-content p {
  margin: 0;
  color: #5f6c72;
  font-size: 10px;
  line-height: 1.5;
}

/* LOAD MORE */
.load-more-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 14px;
  margin-top: 15px;
  border: 1px solid #f3d7c3;
  background: #ffffff;
  color: #fa8232;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
}

.load-more-button:hover {
  background: #fa8232;
  color: #ffffff;
}

/* TABLET */
@media (max-width: 768px) {
  .blog-comments {
    margin-top: 28px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .comment-heading {
    gap: 5px;
  }
}
</style>
