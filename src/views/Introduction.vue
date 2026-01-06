<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showImagePreview = ref(false)

const handleEnter = () => {
  router.push('/login')
}

const openImagePreview = () => {
  showImagePreview.value = true
}

const closeImagePreview = () => {
  showImagePreview.value = false
}
</script>

<template>
  <div class="intro-container">
    <header class="intro-header">
      <div class="logo">WangHi And Anki</div>
      <div class="menu-icon">
        <div class="hamburger"></div>
      </div>
    </header>

    <!-- Image Preview Modal -->
    <div v-if="showImagePreview" class="image-preview-modal" @click="closeImagePreview">
      <div class="preview-content">
        <img src="https://s3.bmp.ovh/imgs/2025/12/31/328536d85379257f.png" alt="WangHi and Anki" class="preview-img" />
        <button class="close-btn" @click.stop="closeImagePreview">✕</button>
      </div>
    </div>

    <main class="intro-main">
      <!-- Abstract Colored Blobs with Randomized Animations -->
      <div class="blob blob-blue-1 anim-1"></div>
      <div class="blob blob-yellow-1 anim-2"></div>
      <div class="blob blob-red-1 anim-3"></div>
      <div class="blob blob-blue-2 anim-4"></div>
      <div class="blob blob-yellow-2 anim-5"></div>
      <div class="blob blob-green-1 anim-1"></div>
      <div class="blob blob-pink-1 anim-2"></div>
      
       <!-- More detailed shapes simulation -->
       <div class="blob blob-yellow-big anim-3"></div>
       <div class="blob blob-red-long anim-4"></div>
       <div class="blob blob-blue-long anim-5"></div>

      <!-- Main Content Wrapper -->
      <div class="main-content-wrapper">
        <!-- Our Photo -->
        <div class="our-photo" @click="openImagePreview">
          <img src="https://s3.bmp.ovh/imgs/2025/12/31/328536d85379257f.png" alt="WangHi and Anki" class="photo-img" />
        </div>

        <!-- Hero Text -->
        <div class="hero-text-container">
          <h1 class="main-title">
            love in the kitchen
          </h1>
          <p class="sub-title">
            安琪和小王的💗在这里绽放
          </p>
        </div>

        <!-- Enter Button -->
        <div class="enter-btn-container">
          <button @click="handleEnter" class="enter-system-btn">
            ENTER SYSTEM
          </button>
        </div>
      </div>
    </main>

    <!-- News ticker simulation -->
    <div class="news-ticker-container">
        <div class="news-ticker">
            <span class="news-label">News</span>
            <span class="news-date">2025.5.1</span>
            <span class="news-content">love契約を締結</span>
        </div>
    </div>
    
    <div class="lang-switch">
        <span>CHANG SHA ▼</span>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Noto+Sans+JP:wght@400;700&family=Inter:wght@400;500&display=swap');

.intro-container {
  width: 100vw;
  height: 100vh;
  position: relative;
  overflow: hidden;
  background-color: #f9f9f9;
  background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E");
  color: #333;
  font-family: 'Noto Sans JP', sans-serif;
}

.intro-header {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  padding: 30px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 20;
}

.logo {
  font-family: 'Inter', sans-serif;
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.1em;
  color: #000;
}

.menu-icon {
  width: 40px;
  height: 40px;
  background: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  cursor: pointer;
}

.hamburger {
  width: 16px;
  height: 2px;
  background: #333;
  position: relative;
}

.hamburger::before, .hamburger::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  background: #333;
  left: 0;
}

.hamburger::before { top: -5px; }
.hamburger::after { bottom: -5px; }

.intro-main {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  padding-left: 10%;
  z-index: 10;
}

.main-title {
  font-family: 'Dancing Script', cursive;
  font-size: 5rem;
  font-weight: 700;
  color: #333;
  margin: 0;
  line-height: 1.2;
}

.sub-title {
  font-family: 'Noto Sans JP', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  color: #555;
  margin-top: 10px;
  letter-spacing: 0.05em;
}

/* Blobs */
.blob {
  position: absolute;
  background-size: cover;
  opacity: 0.9;
  filter: multiply;
  mix-blend-mode: multiply;
  /* animation will be set by specific classes */
}

/* Shapes simulated with border-radius */
.blob-blue-1 {
    top: -10%; right: -5%;
    width: 300px; height: 300px;
    background-color: #2b5c92;
    border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
}

.blob-yellow-1 {
    top: 20%; left: 35%;
    width: 150px; height: 100px;
    background-color: #f7e652;
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    transform: rotate(-15deg);
}

.blob-blue-2 {
    top: 25%; left: 50%;
    width: 80px; height: 200px;
    background-color: #2b5c92;
    border-radius: 40% 60% 20% 80% / 60% 20% 80% 40%;
    transform: rotate(25deg);
}

.blob-red-1 {
    top: 40%; left: 20%;
    width: 120px; height: 300px;
    background-color: #c43a62;
    border-radius: 50% 50% 20% 80% / 70% 50% 20% 50%;
    transform: rotate(-10deg);
}

.blob-yellow-big {
    bottom: 10%; left: 50%;
    width: 350px; height: 250px;
    background-color: #f7e652;
    border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
    opacity: 0.8;
}

.blob-red-long {
    top: 30%; right: 25%;
    width: 80px; height: 200px;
    background-color: #c43a62;
    border-radius: 60% 40% 30% 70% / 60% 30% 70% 40%;
    transform: rotate(15deg);
}

.blob-pink-1 {
    bottom: 20%; left: 30%;
    width: 80px; height: 50px;
    background-color: #fba18d; /* Pinkish-orange */
    border-radius: 50%;
    transform: rotate(-30deg);
}

.blob-green-1 {
    bottom: 5%; left: 20%;
    width: 120px; height: 100px;
    background-color: #cbdb2a;
    border-radius: 50% 50% 20% 20%;
}

.blob-blue-long {
    top: 15%; right: 20%;
    width: 40px; height: 40px;
    background-color: #aadddd; /* Light blue dot */
    border-radius: 50%;
}


/* Randomized Animations */
.anim-1 { animation: float-path-1 25s infinite ease-in-out alternate; }
.anim-2 { animation: float-path-2 32s infinite ease-in-out alternate; }
.anim-3 { animation: float-path-3 28s infinite ease-in-out alternate; }
.anim-4 { animation: float-path-4 35s infinite ease-in-out alternate; }
.anim-5 { animation: float-path-5 30s infinite ease-in-out alternate; }

@keyframes float-path-1 {
  0% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(30px, -20px) rotate(5deg); }
  66% { transform: translate(-20px, 40px) rotate(-5deg); }
  100% { transform: translate(10px, 10px) rotate(0deg); }
}

@keyframes float-path-2 {
  0% { transform: translate(0, 0) scale(1); }
  50% { transform: translate(-40px, -40px) scale(1.1) rotate(10deg); }
  100% { transform: translate(0, 0) scale(1) rotate(0deg); }
}

@keyframes float-path-3 {
  0% { transform: translate(0, 0); }
  25% { transform: translate(20px, 20px) rotate(-5deg); }
  75% { transform: translate(-30px, -10px) rotate(5deg); }
  100% { transform: translate(0, 0); }
}

@keyframes float-path-4 {
  0% { transform: translate(0, 0) rotate(0deg); }
  50% { transform: translate(50px, 0) rotate(15deg) scale(0.9); }
  100% { transform: translate(0, 0) rotate(0deg); }
}

@keyframes float-path-5 {
  0% { transform: translate(0, 0); }
  33% { transform: translate(-20px, 30px); }
  66% { transform: translate(30px, -20px); }
  100% { transform: translate(0, 0); }
}




.enter-system-btn {
    background-color: #333;
    color: #fff;
    border: none;
    padding: 12px 30px;
    border-radius: 30px;
    font-size: 0.9rem;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    transition: transform 0.2s, background-color 0.2s;
}

.enter-system-btn:hover {
    background-color: #000;
    transform: scale(1.05);
}

/* News Ticker */
.news-ticker-container {
    position: absolute;
    bottom: 40px;
    right: 40px;
    background: #fff;
    padding: 15px 25px;
    border-radius: 10px; /* Rounded corners but more boxy */
    box-shadow: 0 5px 20px rgba(0,0,0,0.05);
    z-index: 20;
    max-width: 400px;
}

.news-ticker {
    display: flex;
    align-items: center;
    gap: 15px;
    font-size: 0.8rem;
}

.news-label {
    font-weight: 700;
    font-size: 0.75rem;
}

.news-date {
    color: #999;
    font-size: 0.75rem;
}

.news-content {
    font-weight: 500;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.lang-switch {
    position: absolute;
    bottom: 10px;
    right: 40px;
    font-size: 0.7rem;
    font-weight: 700;
    color: #333;
    z-index: 20;
    background: #fff;
    padding: 5px 10px;
    border-radius: 4px;
    border: 1px solid #eee;
}

/* Our Photo Styles */
.our-photo {
    position: absolute;
    top: 180px; /* Between logo and main title */
    left: 120px; /* Diagonal position */
    z-index: 15;
    width: 380px;
    height: auto;
    border-radius: 24px;
    overflow: hidden;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    transform: rotate(-3deg);
    transition: all 0.4s ease;
    cursor: pointer;
    opacity: 0.95;
}

.our-photo:hover {
    transform: rotate(0deg) scale(1.03);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
    opacity: 1;
    z-index: 25;
}

.photo-img {
    width: 100%;
    height: auto;
    display: block;
    object-fit: cover;
}

/* Image Preview Modal */
.image-preview-modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.85);
    backdrop-filter: blur(10px);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

.preview-content {
    position: relative;
    max-width: 90vw;
    max-height: 90vh;
    animation: zoomIn 0.3s ease;
}

@keyframes zoomIn {
    from {
        transform: scale(0.8);
        opacity: 0;
    }
    to {
        transform: scale(1);
        opacity: 1;
    }
}

.preview-img {
    max-width: 100%;
    max-height: 90vh;
    border-radius: 12px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.close-btn {
    position: absolute;
    top: -50px;
    right: 0;
    background: rgba(255, 255, 255, 0.2);
    border: 2px solid rgba(255, 255, 255, 0.5);
    color: #fff;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
}

.close-btn:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: rotate(90deg);
}

/* Main Content Wrapper for Mobile */
.main-content-wrapper {
    display: contents; /* Use contents to not affect desktop layout */
}

/* Desktop: Keep original layout */
@media (min-width: 769px) {
    .main-content-wrapper {
        display: contents;
    }

    /* Original desktop photo position */
    .our-photo {
        position: absolute;
        top: 180px;
        left: 120px;
        z-index: 15;
        width: 380px;
        height: auto;
        border-radius: 24px;
        overflow: hidden;
        box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
        transform: rotate(-3deg);
        transition: all 0.4s ease;
        cursor: pointer;
        opacity: 0.95;
    }

    .our-photo:hover {
        transform: rotate(0deg) scale(1.03);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.2);
        opacity: 1;
        z-index: 25;
    }

    /* Original desktop text position */
    .hero-text-container {
        position: relative;
        z-index: 15;
    }

    /* Original desktop button position */
    .enter-btn-container {
        position: absolute;
        bottom: 50px;
        left: 40px;
        z-index: 20;
    }
}

/* ============ Mobile Responsive Styles ============ */
@media (max-width: 768px) {
    .intro-header {
        padding: 20px;
    }

    .logo {
        font-size: 12px;
    }

    .menu-icon {
        width: 36px;
        height: 36px;
    }

    /* Hide or reduce blobs on mobile */
    .blob {
        opacity: 0.6;
    }

    .blob-blue-1,
    .blob-yellow-big,
    .blob-red-long {
        display: none;
    }

    .blob-yellow-1 {
        width: 100px;
        height: 70px;
    }

    .blob-red-1 {
        width: 80px;
        height: 200px;
    }

    /* Adjust main content */
    .intro-main {
        padding: 0;
        justify-content: center;
        align-items: center;
        display: flex;
    }

    /* Show and style the wrapper on mobile */
    .main-content-wrapper {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: 100%;
        max-width: 400px;
        padding: 0 20px;
        position: relative;
        z-index: 15;
    }

    /* Photo adjustments */
    .our-photo {
        position: static;
        transform: rotate(-2deg);
        width: 260px;
        margin: 0 auto 25px;
        display: block;
    }

    .our-photo:hover {
        transform: rotate(0deg) scale(1.02);
    }

    /* Hero text */
    .hero-text-container {
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        margin-bottom: 25px;
    }

    .main-title {
        font-size: 2.5rem;
        margin: 0 0 10px 0;
    }

    .sub-title {
        font-size: 0.9rem;
        margin: 0;
    }

    /* Button adjustments */
    .enter-btn-container {
        position: static;
        margin: 0;
        transform: none;
        left: auto;
        bottom: auto;
        display: flex;
        justify-content: center;
    }

    .enter-system-btn {
        padding: 12px 32px;
        font-size: 0.9rem;
    }

    /* Bottom bar with news and lang switch */
    .news-ticker-container {
        position: fixed;
        bottom: 20px;
        left: 20px;
        right: auto;
        width: calc(60% - 25px);
        max-width: none;
        padding: 10px 15px;
        border-radius: 8px;
    }

    .news-ticker {
        gap: 8px;
        font-size: 0.7rem;
        flex-wrap: nowrap;
    }

    .news-content {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 150px;
    }

    .lang-switch {
        position: fixed;
        bottom: 20px;
        right: 20px;
        left: auto;
        width: calc(35% - 25px);
        font-size: 0.65rem;
        text-align: center;
        padding: 10px 8px;
    }

    /* Preview modal adjustments */
    .preview-content {
        max-width: 95vw;
        max-height: 80vh;
    }

    .close-btn {
        top: -40px;
        width: 36px;
        height: 36px;
        font-size: 20px;
    }
}

@media (max-width: 480px) {
    .main-content-wrapper {
        max-width: 350px;
        padding: 0 15px;
    }

    .our-photo {
        width: 220px;
        margin-bottom: 20px;
    }

    .hero-text-container {
        margin-bottom: 20px;
    }

    .main-title {
        font-size: 2rem;
        margin: 0 0 8px 0;
    }

    .sub-title {
        font-size: 0.8rem;
    }

    .enter-system-btn {
        padding: 10px 28px;
        font-size: 0.85rem;
    }

    .news-ticker-container {
        width: calc(55% - 25px);
        padding: 8px 12px;
    }

    .news-ticker {
        font-size: 0.65rem;
        gap: 6px;
    }

    .news-label,
    .news-date {
        font-size: 0.65rem;
    }

    .news-content {
        max-width: 100px;
    }

    .lang-switch {
        width: calc(40% - 25px);
        font-size: 0.6rem;
        padding: 8px 6px;
    }
}
</style>
