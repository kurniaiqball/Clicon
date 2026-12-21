
<template>
  <section class="contact-support">
    <div class="container">

      <!-- SECTION TITLE -->
      <div class="section-heading">
        <span class="heading-label">
          CONTACT US
        </span>

        <h2>
          Don’t find your answer.<br />
          Contact with us
        </h2>
      </div>

      <!-- CONTACT CARDS -->
      <div class="contact-grid">

        <!-- CALL US -->
        <div class="contact-card">

          <div class="contact-icon call-icon">
            <i class="fa-solid fa-phone-volume"></i>
          </div>

          <div class="contact-content">
            <h3>Call us now</h3>

            <p>
              We are available online from 9:00 AM to 5:00 PM
              (GMT+5:45) Talk with us now
            </p>

            <h4>+1-202-555-0126</h4>

            <button class="call-button">
              CALL NOW
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>

        </div>

        <!-- CHAT WITH US -->
        <div class="contact-card">

          <div class="contact-icon chat-icon">
            <i class="fa-regular fa-comment-dots"></i>
          </div>

          <div class="contact-content">
            <h3>Chat with us</h3>

            <p>
              We are available online from 9:00 AM to 5:00 PM
              (GMT+5:45) Talk with us now
            </p>

            <h4>Support@clicon.com</h4>

            <button class="chat-button">
              CONTACT US
              <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>

        </div>

      </div>

    </div>
  </section>
</template>

<style scoped>
.contact-support {
  width: 100%;
  padding: 48px 0 55px;
  background: #f2f4f5;
}

.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* HEADING */
.section-heading {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 30px;
}

.heading-label {
  background: #2da5e7;
  color: #ffffff;
  padding: 7px 12px;
  font-size: 11px;
  font-weight: 600;
  margin-bottom: 12px;
}

.section-heading h2 {
  color: #191c1f;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.35;
  margin: 0;
}

/* CONTACT GRID */
.contact-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  max-width: 850px;
  margin: 0 auto;
}

/* CARD */
.contact-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  background: #ffffff;
  padding: 22px;
  min-height: 165px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.08);
}

/* ICON */
.contact-icon {
  width: 65px;
  height: 65px;
  min-width: 65px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 24px;
}

.call-icon {
  background: #e7f5ff;
  color: #2da5e7;
}

.chat-icon {
  background: #e8f9e9;
  color: #2dbb35;
}

/* CONTENT */
.contact-content {
  flex: 1;
  min-width: 0;
}

.contact-content h3 {
  font-size: 14px;
  font-weight: 600;
  color: #191c1f;
  margin: 0 0 5px;
}

.contact-content p {
  color: #77878f;
  font-size: 11px;
  line-height: 1.5;
  margin: 0 0 9px;
}

.contact-content h4 {
  color: #191c1f;
  font-size: 17px;
  font-weight: 500;
  margin: 0 0 14px;
  overflow-wrap: anywhere;
}

/* BUTTONS */
.contact-content button {
  height: 36px;
  padding: 0 16px;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  border: none;
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
}

.call-button {
  background: #2da5e7;
}

.chat-button {
  background: #2dbb35;
}

.contact-content button i {
  font-size: 12px;
}

/* TABLET */
@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
    max-width: 500px;
  }

  .section-heading h2 {
    font-size: 22px;
  }
}

/* MOBILE */
@media (max-width: 480px) {
  .contact-support {
    padding: 38px 0;
  }

  .section-heading h2 {
    font-size: 20px;
  }

  .contact-card {
    padding: 16px;
    gap: 12px;
  }

  .contact-icon {
    width: 52px;
    height: 52px;
    min-width: 52px;
    font-size: 20px;
  }

  .contact-content h4 {
    font-size: 15px;
  }
}
</style>
