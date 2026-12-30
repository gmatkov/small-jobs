<template>
  <section>
    <div class="hero-container">
      <div class="content-inner">
        <h1 class="hero-title hidden-sm">
          <span class="text-green">Mali poslovi.</span> Velike usluge.
        </h1>
        <h1 class="hero-title hidden-lg">
          <span class="text-green sm">mali poslovi</span><br />
          velike usluge
        </h1>
        <div class="hero-text">
          Oglasi besplatno.
          <span class="text-green">&nbsp;Dogovori izravno.</span>
          <div>Bez <span class="text-green">posrednika</span> i provizije.</div>
        </div>
        <div class="hero-actions">
          <NuxtLink to="/jobs/create" class="btn btn-primary"
            >Objavi oglas</NuxtLink
          >
        </div>
        <div class="hero-text">
          Registiraj obrt. Nađi lokalni oglas.
          <div>Prva 3 mjeseca besplatno</div>

          <div></div>
        </div>
        <div class="hero-actions">
          <NuxtLink to="/auth/registration" class="btn btn-link">
            Pretraži oglase
          </NuxtLink>
        </div>
      </div>

      <!-- <div class="grid-full-width">
          <UiPromoBadge />
        </div> -->
    </div>
  </section>
</template>

<style scoped>
.hero-container {
  margin: 0 auto;
}

.hero-content {
  width: 100%;
}

.content-inner {
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.hero-title {
  margin-top: 0;
}

.hero-text {
  font-size: 1.125rem;
  max-width: 448px;
  margin-bottom: 12px;
  font-weight: 700;
  line-height: 1.5;
}

.hero-actions {
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  max-width: 320px;
  margin-bottom: 40px;
}

@media (min-width: 1024px) {
  .content-inner {
    text-align: center;
    padding: 48px 0;
  }

  .btn {
    width: 320px;
  }
}
</style>
