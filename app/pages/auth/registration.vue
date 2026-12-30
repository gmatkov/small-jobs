<template>
  <div class="grid-container">
    <AuthRegistrationForm />
  </div>
</template>

<style lang="css" scoped>
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  @media (max-width: 767px) {
    gap: 1rem;
    grid-template-columns: 1fr;
  }
}
</style>
