<script setup lang="ts">
const userType = defineModel<'client' | 'provider'>({ default: 'client' });

const setType = (type: any) => {
  userType.value = type;
};
</script>

<template>
  <div class="toggle-container">
    <div
      class="slider"
      :class="{ 'slide-right': userType === 'provider' }"></div>

    <button
      type="button"
      class="toggle-btn"
      :class="{ active: userType === 'client' }"
      @click="setType('client')">
      Privatni račun
    </button>

    <button
      type="button"
      class="toggle-btn"
      :class="{ active: userType === 'provider' }"
      @click="setType('provider')">
      Poslovni račun
    </button>
  </div>
</template>

<style scoped>
.toggle-container {
  position: relative;
  display: flex;
  background-color: #f1f5f9;
  border-radius: 30px;
  padding: 4px;
  width: 100%;
  max-width: 320px;
  margin: 20px auto;
  border: 1px solid #e2e8f0;
  user-select: none;
}

.toggle-btn {
  position: relative;
  z-index: 2;
  flex: 1;
  background: none;
  border: none;
  padding: 10px 0;
  font-size: 14px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  transition: color 0.3s ease;
  outline: none;
  text-align: center;
}

.toggle-btn.active {
  color: #ffffff;
}

.slider {
  position: absolute;
  top: 4px;
  left: 4px;
  bottom: 4px;
  width: calc(50% - 4px);
  background-color: var(--primary);
  border-radius: 26px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.slider.slide-right {
  transform: translateX(100%);
}
</style>
