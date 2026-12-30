<script setup lang="ts">
import { adService } from '~/services/adServices';

definePageMeta({
  middleware: ['authenticated'],
});

const route = useRoute();
const id = computed(() =>
  typeof route.params.id === 'string' ? route.params.id : '',
);
const recentlyCreatedAd = useState<string | null>(
  'recently-created-ad',
  () => null,
);
const showSavedMessage = ref(false);

const { data, error, status, refresh } = await adService.getAd(id);
const ad = computed(() => data.value?.ad);

const statusLabels = {
  draft: 'Nacrt',
  published: 'Objavljen',
  closed: 'Zatvoren',
};
const contactLabels = {
  message: 'Poruka',
  phone: 'Telefonski poziv',
  both: 'Poruka ili telefonski poziv',
};

onMounted(() => {
  if (recentlyCreatedAd.value === id.value) {
    showSavedMessage.value = true;
    recentlyCreatedAd.value = null;
  }
});

watch(id, () => {
  showSavedMessage.value = false;
});
</script>

<template>
  <div class="page-wrapper">
    <header class="top-app-bar">
      <div class="header-container">
        <button type="button" class="back-btn" @click="$router.back()">
          <span class="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 class="header-title">Detalji posla</h1>
      </div>
    </header>

    <main class="main-content">
      <p v-if="showSavedMessage" class="success-message" role="status">
        Oglas je uspješno spremljen.
      </p>
      <p v-if="status === 'pending'" role="status">Učitavanje oglasa…</p>
      <div v-else-if="error" role="alert">
        <p>Oglas nije moguće dohvatiti ili nije dostupan.</p>
        <UiButton type="button" @click="refresh()">Pokušaj ponovno</UiButton>
      </div>
      <article v-else-if="ad" class="ad-details">
        <p class="ad-status">{{ statusLabels[ad.status] }}</p>
        <h2>{{ ad.title }}</h2>
        <p class="ad-description">{{ ad.description }}</p>
        <dl>
          <dt>Kategorija</dt>
          <dd>{{ ad.categories?.name ?? 'Nije dostupna' }}</dd>
          <dt>Grad</dt>
          <dd>{{ ad.postal_code }} {{ ad.location }}</dd>
          <dt>Cijena</dt>
          <dd>{{ ad.price === null ? 'Nije navedena' : `${ad.price} €` }}</dd>
          <dt>Način kontakta</dt>
          <dd>{{ contactLabels[ad.contact_method] }}</dd>
        </dl>
      </article>
    </main>
  </div>
</template>

<style scoped>
.main-content {
  max-width: 640px;
  margin: 0 auto;
  padding: 24px 0 64px;
}

.success-message {
  padding: 16px;
  color: #075e57;
  background: #d7f3ed;
  border-radius: 8px;
}

.ad-status {
  color: var(--secondary);
}

.ad-description {
  white-space: pre-wrap;
}

dt {
  margin-top: 16px;
  font-weight: 700;
}

dd {
  margin: 4px 0 0;
}
</style>
