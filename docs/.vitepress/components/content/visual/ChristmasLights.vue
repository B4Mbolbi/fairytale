<template>
  <div class="garland-container">
    <svg width="100%" height="50" viewBox="0 0 1000 50" preserveAspectRatio="none">
      <!-- Провод -->
      <path d="M0,10 Q50,30 100,10 T200,10 T300,10 T400,10 T500,10 T600,10 T700,10 T800,10 T900,10 T1000,10" 
            fill="none" stroke="#555" stroke-width="2"/>
      
      <!-- Лампочки -->
      <g v-for="i in 10" :key="i">
        <circle :cx="i * 100 - 50" cy="20" r="6" class="bulb" :style="{ animationDelay: `${i * 0.2}s` }" />
      </g>
    </svg>
  </div>
</template>

<style scoped>
.garland-container {
  width: 100%;
  margin-bottom: 20px;
  position: relative;
  z-index: 10;
}

.bulb {
  fill: var(--vp-c-brand-1);
  animation: twinkle 1.5s infinite alternate;
}

@keyframes twinkle {
  0% { opacity: 0.3; filter: drop-shadow(0 0 2px var(--vp-c-brand-1)); }
  100% { opacity: 1; filter: drop-shadow(0 0 8px var(--vp-c-brand-1)); }
}
</style>