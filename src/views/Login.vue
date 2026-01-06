<template>
  <div class="login-container">
    <!-- Abstract Colored Blobs (Large Background) -->
    <div class="blob blob-blue-1"></div>
    <div class="blob blob-yellow-1"></div>
    <div class="blob blob-red-1"></div>
    <div class="blob blob-green-1"></div>
    <div class="blob blob-pink-1"></div>

    <!-- Floating Dispersed Particles (New Decoration) -->
    <div class="particle particle-1"></div>
    <div class="particle particle-2"></div>
    <div class="particle particle-3"></div>
    <div class="particle particle-4"></div>
    <div class="particle particle-5"></div>
    <div class="particle particle-6"></div>
    <div class="particle particle-7"></div>
    <div class="particle particle-8"></div>
    
    <header class="login-header">
       <h1 class="page-title">WHO WE ARE</h1>
       <p class="page-subtitle">Login to System</p>
    </header>

    <div class="login-row">
      <!-- 左侧宠物卡片 -->
      <div class="pet-card drop-left">
        <img class="pet-img" src="https://s3.bmp.ovh/imgs/2025/12/31/e7f1101904d425cf.png" alt="cute dog" />
      </div>

      <!-- 中央登录卡片 -->
      <main class="login-main">
        <!-- Central Card: Login Form -->
      <!-- Central Card: Login Form -->
      <div class="main-card">
        <!-- Decorative dots pattern simulation -->
        <div class="pattern-dots top-right"></div>
        <div class="pattern-dots bottom-left"></div>

        <div class="card-content">
            <h2 class="card-title">未来から考える。</h2>
            <p class="card-subtitle">Thinking from the future.</p>
            
            <el-form 
                ref="loginFormRef"
                :model="loginForm"
                :rules="rules"
                class="login-form"
                @keyup.enter="handleLogin"
            >
                <el-form-item prop="username">
                    <el-input 
                        v-model="loginForm.username" 
                        placeholder="Username" 
                        class="custom-input"
                    />
                </el-form-item>
                
                <el-form-item prop="password">
                    <el-input 
                        v-model="loginForm.password" 
                        type="password" 
                        placeholder="Password" 
                        class="custom-input"
                        show-password
                    />
                </el-form-item>

                <div class="form-actions">
                    <el-button 
                        :loading="loading" 
                        class="login-btn"
                        @click="handleLogin"
                    >
                        LOGIN
                    </el-button>
                </div>
            </el-form>
             
             <div class="login-tip">
                <small>Default: admin / 123456</small>
             </div>
        </div>
      </div>

      <!-- Bottom Three Cards -->
      <div class="feature-cards">
        <div class="feature-card">
            <h3 class="feature-title">美食</h3>
            <p class="feature-subtitle">Gourmet</p>
        </div>
        <div class="feature-card">
            <h3 class="feature-title">营养</h3>
            <p class="feature-subtitle">Nutrition</p>
        </div>
        <div class="feature-card">
            <h3 class="feature-title">爱与责任</h3>
            <p class="feature-subtitle">Love & Responsibility</p>
        </div>
      </div>
      </main>

      <!-- 右侧宠物卡片 -->
      <div class="pet-card drop-right">
        <img class="pet-img" src="https://s3.bmp.ovh/imgs/2025/12/31/f50aa99f99bde90a.png">
      </div>
    </div>

    <!-- Navigation/Decorations -->
    <div class="menu-btn">
        <div class="hamburger"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()
const loginFormRef = ref(null)
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const rules = {
  username: [
    { required: true, message: 'Please input username', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Please input password', trigger: 'blur' },
    { min: 6, message: 'Length should be at least 6', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  await loginFormRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      
      // 模拟登录请求
      setTimeout(() => {
        if (loginForm.username === 'admin' && loginForm.password === '123456') {
          const token = 'mock-token-' + Date.now()
          const userInfo = {
            username: loginForm.username,
            name: 'Admin'
          }
          
          userStore.setToken(token)
          userStore.setUserInfo(userInfo)
          
          ElMessage.success('Login Successfully')
          router.push('/system/dashboard')
        } else {
          ElMessage.error('Invalid username or password')
        }
        loading.value = false
      }, 1000)
    }
  })
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Inter:wght@400;500;600&display=swap');

.login-container {
  width: 100vw;
  min-height: 100vh;
  position: relative;
  overflow-x: hidden;
  background-color: #f9f9f9;
  background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E");
  font-family: 'Noto Sans JP', sans-serif;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 40px;
}

/* Header */
.login-header {
    position: absolute;
    top: 40px;
    left: 10%;
    z-index: 10;
}

.page-title {
    font-size: 2rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    margin: 0;
    color: #333;
}

.page-subtitle {
     font-size: 0.9rem;
     color: #666;
     margin-top: 5px;
     letter-spacing: 0.05em;
}

/* Blobs Background */
.blob {
  position: absolute;
  background-size: cover;
  opacity: 0.8;
  filter: multiply;
  mix-blend-mode: multiply;
  z-index: 0;
  animation: float 15s infinite ease-in-out alternate;
}

.blob-blue-1 {
    top: 10%; right: 10%;
    width: 200px; height: 150px;
    background-color: #00a0e9; /* Cyan Blue */
    border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
}

.blob-yellow-1 {
    top: 20%; left: 30%;
    width: 120px; height: 120px;
    background-color: #fff100; /* Yellow */
    border-radius: 60% 40% 30% 70%;
    transform: rotate(15deg);
}

.blob-red-1 {
    bottom: 20%; left: 10%;
    width: 250px; height: 180px;
    background-color: #e60012; /* Red */
    border-radius: 50% 50% 20% 80%;
}

.blob-green-1 {
    top: 50%; right: 5%;
    width: 100px; height: 100px;
    background-color: #8fc31f; /* Green */
    border-radius: 50%;
}

.blob-pink-1 {
    top: 5%; left: 5%;
    width: 80px; height: 80px;
    background-color: #f6adba;
    border-radius: 30% 70% 70% 30%;
}

/* Floating Particles (Small Shapes) */
.particle {
  position: absolute;
  opacity: 0.8;
  z-index: 1;
  mix-blend-mode: multiply;
  animation: floatParticle 8s infinite ease-in-out;
}

.particle-1 {
    width: 30px; height: 40px;
    background-color: #f6adba; /* Pink */
    border-radius: 50% 20%;
    top: 18%; left: 25%;
    animation-delay: 0s;
}

.particle-2 {
    width: 25px; height: 25px;
    background-color: #fff100; /* Yellow */
    border-radius: 50%;
    top: 15%; left: 35%;
    animation-delay: 1.5s;
}

.particle-3 {
    width: 40px; height: 20px;
    background-color: #e60012; /* Red */
    border-radius: 20% 50%;
    top: 22%; left: 32%;
    transform: rotate(-15deg);
    animation-delay: 3s;
}

.particle-4 {
    width: 20px; height: 20px;
    background-color: #00a0e9; /* Blue */
    border-radius: 30% 70%;
    bottom: 45%; left: 45%;
    animation-delay: 2s;
}

.particle-5 {
    width: 35px; height: 35px;
    background-color: #f6adba; /* Pink */
    border-radius: 40% 60%;
    bottom: 40%; left: 40%;
    animation-delay: 0.5s;
}

.particle-6 {
    width: 25px; height: 40px;
    background-color: #8fc31f; /* Green */
    border-radius: 30% 50% 60% 40%;
    bottom: 42%; left: 55%;
    transform: rotate(30deg);
    animation-delay: 4s;
}

.particle-7 {
    width: 15px; height: 15px;
    background-color: #2b5c92; /* Dark Blue */
    border-radius: 50%;
    bottom: 38%; left: 52%;
    animation-delay: 1.2s;
}

.particle-8 {
  width: 50px; height: 30px;
  background-color: #fca5a5;
  border-radius: 50%;
  top: 60%; left: 15%;
  animation-delay: 2.5s;
}


/* Main Content */
.login-main {
    position: relative;
    z-index: 5;
    width: 100%;
    max-width: 1000px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 60px;
}

/* Main Card */
.main-card {
    background: #fff;
    border-radius: 40px;
    padding: 60px 80px;
    width: 100%;
    max-width: 700px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.05);
    position: relative;
    text-align: center;
    overflow: hidden;
}

/* Pattern Dots Styles */
.pattern-dots {
    position: absolute;
    width: 100px;
    height: 100px;
    background-image: radial-gradient(#00a0e9 20%, transparent 20%),
                      radial-gradient(#fff100 20%, transparent 20%);
    background-size: 10px 10px;
    background-position: 0 0, 5px 5px;
    opacity: 0.3;
}

.pattern-dots.top-right { top: -20px; right: -20px; transform: rotate(45deg); }
.pattern-dots.bottom-left { bottom: -20px; left: -20px; transform: rotate(15deg); }


.card-title {
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 10px;
    color: #333;
}

.card-subtitle {
     font-size: 0.9rem;
     color: #888;
     margin-bottom: 40px;
     font-family: 'Inter', sans-serif;
     letter-spacing: 0.05em;
}

/* Form Styles */
.login-form {
    width: 100%;
    max-width: 320px;
    margin: 0 auto;
}

.login-form :deep(.el-input__wrapper) {
    box-shadow: none !important;
    border-bottom: 2px solid #eee;
    background: transparent;
    padding: 0;
    border-radius: 0;
    transition: border-color 0.3s;
}

.login-form :deep(.el-input__wrapper:hover),
.login-form :deep(.el-input__wrapper.is-focus) {
    border-bottom-color: #333;
}

.login-form :deep(.el-input__inner) {
    height: 50px;
    font-size: 1rem;
    color: #333;
    text-align: center;
}

.form-actions {
    margin-top: 40px;
}

.login-btn {
    width: 100%;
    height: 50px;
    border-radius: 25px;
    background: #333;
    color: #fff;
    font-weight: 600;
    letter-spacing: 0.1em;
    border: none;
    transition: transform 0.2s, background-color 0.2s;
}

.login-btn:hover {
    background: #000;
    transform: translateY(-2px);
}

.login-tip {
    margin-top: 20px;
    color: #999;
}

/* Feature Cards */
.feature-cards {
    display: flex;
    gap: 30px;
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
}

.feature-card {
    background: #fff;
    padding: 30px 40px;
    border-radius: 12px;
    min-width: 250px;
    text-align: center;
    box-shadow: 0 10px 30px rgba(0,0,0,0.03);
    transition: transform 0.3s;
    position: relative;
    overflow: hidden;
}

.feature-card:hover {
    transform: translateY(-10px);
}

.feature-title {
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 8px;
    color: #333;
}

.feature-subtitle {
     font-size: 0.8rem;
     color: #888;
     font-family: 'Inter', sans-serif;
}

/* Menu Button */
.menu-btn {
    position: absolute;
    top: 40px;
    right: 40px;
    width: 50px;
    height: 50px;
    background: #fff;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    box-shadow: 0 5px 15px rgba(0,0,0,0.05);
    cursor: pointer;
    z-index: 20;
}

.hamburger {
  width: 20px;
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

.hamburger::before { top: -6px; }
.hamburger::after { bottom: -6px; }


/* Animations */
@keyframes float {
  0% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-30px) rotate(5deg); }
  100% { transform: translateY(0) rotate(0deg); }
}

@keyframes floatParticle {
  0% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(10px, -15px) rotate(10deg); }
  66% { transform: translate(-5px, 10px) rotate(-5deg); }
  100% { transform: translate(0, 0) rotate(0deg); }
}

/* New Login Row Layout */
.login-row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 50px; /* Increased gap for better spacing */
  width: 100%;
  max-width: 1200px;
  position: relative;
  z-index: 5;
}

/* Override some main styles for the new layout */
.login-main {
    gap: 40px; /* Reduced gap inside the main column */
}

/* ============ Pet Card Styles & Animations ============ */
.pet-card {
  width: 250px;
  height: 250px;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 24px;
  box-shadow: 0 16px 50px rgba(0,0,0,.12);
  background: #fff;
  z-index: 6;
  opacity: 0;
}

.pet-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Left Card (Dog) - Counter-clockwise 10deg */
.pet-card.drop-left {
  animation: drop-bounce-left 1.2s cubic-bezier(0.5, 0.05, 0.55, 0.95) 0.3s forwards;
}

/* Right Card (Cat) - Clockwise 10deg */
.pet-card.drop-right {
  animation: drop-bounce-right 1.2s cubic-bezier(0.5, 0.05, 0.55, 0.95) 0.5s forwards;
}

/* Drop and Bounce Animation - Left (Counter-clockwise) */
@keyframes drop-bounce-left {
  0% {
    transform: translateY(-120vh) rotate(-10deg);
    opacity: 0;
  }
  60% {
    transform: translateY(25px) rotate(-10deg); /* Bounce past */
    opacity: 1;
  }
  80% {
    transform: translateY(-10px) rotate(-10deg); /* Bounce back */
  }
  100% {
    transform: translateY(0) rotate(-10deg); /* Final position */
    opacity: 1;
  }
}

/* Drop and Bounce Animation - Right (Clockwise) */
@keyframes drop-bounce-right {
  0% {
    transform: translateY(-120vh) rotate(10deg);
    opacity: 0;
  }
  60% {
    transform: translateY(25px) rotate(10deg); /* Bounce past */
    opacity: 1;
  }
  80% {
    transform: translateY(-10px) rotate(10deg); /* Bounce back */
  }
  100% {
    transform: translateY(0) rotate(10deg); /* Final position */
    opacity: 1;
  }
}

/* Hover Wobble Animation - Left Card */
.pet-card.drop-left:hover {
  animation: wobble-left 1.5s ease-in-out forwards;
}

/* Hover Wobble Animation - Right Card */
.pet-card.drop-right:hover {
  animation: wobble-right 1.5s ease-in-out forwards;
}

@keyframes wobble-left {
  0%, 100% {
    transform: translateY(0) rotate(-10deg) translateX(0);
    opacity: 1;
  }
  25% {
    transform: translateY(0) rotate(-13deg) translateX(-8px);
    opacity: 1;
  }
  50% {
    transform: translateY(0) rotate(-7deg) translateX(8px);
    opacity: 1;
  }
  75% {
    transform: translateY(0) rotate(-11deg) translateX(-4px);
    opacity: 1;
  }
}

@keyframes wobble-right {
  0%, 100% {
    transform: translateY(0) rotate(10deg) translateX(0);
    opacity: 1;
  }
  25% {
    transform: translateY(0) rotate(13deg) translateX(-8px);
    opacity: 1;
  }
  50% {
    transform: translateY(0) rotate(7deg) translateX(8px);
    opacity: 1;
  }
  75% {
    transform: translateY(0) rotate(11deg) translateX(-4px);
    opacity: 1;
  }
}

/* ============ Mobile Responsive Styles ============ */
@media (max-width: 1024px) {
    .login-row {
        flex-direction: column;
        gap: 30px;
    }

    .pet-card {
        width: 200px;
        height: 200px;
    }

    .login-main {
        width: 100%;
    }
}

@media (max-width: 768px) {
    .login-container {
        padding: 20px;
    }

    /* Header adjustments */
    .login-header {
        top: 20px;
        left: 5%;
    }

    .page-title {
        font-size: 1.3rem;
    }

    .page-subtitle {
        font-size: 0.8rem;
    }

    /* Hide some blobs on mobile */
    .blob-blue-1,
    .blob-yellow-1,
    .blob-red-1 {
        opacity: 0.5;
    }

    .blob-green-1,
    .blob-pink-1 {
        display: none;
    }

    /* Reduce particles */
    .particle-3,
    .particle-4,
    .particle-6,
    .particle-7,
    .particle-8 {
        display: none;
    }

    /* Pet cards - position as "horns" on main card */
    .login-row {
        position: relative;
        flex-direction: column;
        gap: 0;
        padding: 0 20px;
        width: 100%;
    }

    .pet-card {
        width: 90px;
        height: 90px;
        position: absolute;
        z-index: 10;
    }

    .pet-card.drop-left {
        top: -25px;
        left: -15px;
        animation: drop-bounce-left 1.2s cubic-bezier(0.5, 0.05, 0.55, 0.95) 0.3s forwards;
    }

    .pet-card.drop-right {
        top: -25px;
        right: -15px;
        animation: drop-bounce-right 1.2s cubic-bezier(0.5, 0.05, 0.55, 0.95) 0.5s forwards;
    }

    /* Main card */
    .main-card {
        padding: 50px 24px 40px;
        border-radius: 30px;
        max-width: 100%;
        position: relative;
        margin-top: 40px;
    }

    .card-title {
        font-size: 1.5rem;
    }

    .card-subtitle {
        font-size: 0.85rem;
        margin-bottom: 30px;
    }

    .login-form {
        max-width: 100%;
    }

    .login-form :deep(.el-input__inner) {
        height: 45px;
        font-size: 0.95rem;
    }

    .login-btn {
        height: 45px;
        font-size: 0.9rem;
    }

    /* Feature cards */
    .feature-cards {
        flex-direction: column;
        align-items: center;
        gap: 20px;
    }

    .feature-card {
        min-width: 200px;
        width: 100%;
        max-width: 300px;
        padding: 24px 30px;
    }

    .feature-title {
        font-size: 1rem;
    }

    .feature-subtitle {
        font-size: 0.75rem;
    }

    /* Menu button */
    .menu-btn {
        top: 20px;
        right: 20px;
        width: 45px;
        height: 45px;
    }
}

@media (max-width: 480px) {
    .login-container {
        padding: 15px;
    }

    .page-title {
        font-size: 1.1rem;
    }

    .page-subtitle {
        font-size: 0.75rem;
    }

    /* Pet cards smaller - keep as horns */
    .pet-card {
        width: 70px;
        height: 70px;
    }

    .pet-card.drop-left {
        top: -20px;
        left: -12px;
    }

    .pet-card.drop-right {
        top: -20px;
        right: -12px;
    }

    /* Main card */
    .main-card {
        padding: 45px 20px 30px;
        border-radius: 24px;
        margin-top: 35px;
    }

    .card-title {
        font-size: 1.3rem;
    }

    .card-subtitle {
        font-size: 0.8rem;
        margin-bottom: 24px;
    }

    .login-form :deep(.el-input__inner) {
        height: 42px;
        font-size: 0.9rem;
    }

    .login-btn {
        height: 42px;
        font-size: 0.85rem;
    }

    .login-tip {
        font-size: 0.8rem;
    }

    /* Feature cards */
    .feature-card {
        min-width: 100%;
        padding: 20px 24px;
    }

    .feature-title {
        font-size: 0.95rem;
    }

    /* Pattern dots - hide on very small screens */
    .pattern-dots {
        display: none;
    }
}

/* Landscape mobile optimization */
@media (max-width: 768px) and (orientation: landscape) {
    .login-row {
        flex-direction: row;
        gap: 20px;
    }

    .pet-card {
        width: 120px;
        height: 120px;
    }

    .main-card {
        padding: 30px 40px;
    }

    .feature-cards {
        flex-direction: row;
        flex-wrap: wrap;
    }

    .feature-card {
        flex: 1;
        min-width: 150px;
    }
}
</style>
