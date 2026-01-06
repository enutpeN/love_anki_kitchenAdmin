<template>
  <div class="dynamic-background">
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
  </div>
</template>

<style scoped>
.dynamic-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  z-index: -1; /* Ensure it stays behind content */
  overflow: hidden;
  background-color: #f9f9f9;
  background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E");
  pointer-events: none; /* Allow clicks to pass through */
}

/* Blobs */
.blob {
  position: absolute;
  background-size: cover;
  opacity: 0.9;
  filter: multiply;
  mix-blend-mode: multiply;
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
</style>
