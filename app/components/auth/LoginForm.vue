<script lang="ts" setup>
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { z } from 'zod';

const schema = toTypedSchema(
  z.object({
    email: z.email('Unesite važeći email!'),
    password: z.string().min(6, 'Minimalno 6 znakova'),
  }),
);

const { handleSubmit, errors, defineField, meta } = useForm({
  validationSchema: schema,
});

const [email] = defineField('email');
const [password] = defineField('password');

const authStore = useAuthStore();

const { message, redirect } = defineProps<{
  message?: string | null;
  redirect?: string;
}>();

const onSubmit = handleSubmit(async (values) => {
  if (await authStore.login(values.email, values.password)) {
    await navigateTo(redirect || '/dashboard', { external: true });
  }
});
</script>

<template>
  <div class="grid-container">
    <div class="login-form">
      <p v-if="message">{{ message }}</p>
      <div class="login-text">
        <h2>Dobrodošli na <span class="text-green">mali</span>poslovi.hr</h2>
        <p>Prijavite se da biste objavili ili pretraživali oglase.</p>
        <p>
          Nemate račun?
          <NuxtLink to="/auth/registration">Registrirajte se!</NuxtLink>
        </p>
      </div>
      <div>
        <NuxtLink class="btn btn-link">
          <svg
            version="1.1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            xmlns:xlink="http://www.w3.org/1999/xlink">
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
            <path
              fill="#FBBC05"
              d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
            <path fill="none" d="M0 0h48v48H0z"></path>
          </svg>
          <span>Prijavi se s Googleom</span>
        </NuxtLink>
      </div>

      <div class="login-divider">
        <span>ili</span>
      </div>

      <h2>Prijavi se</h2>
      <form @submit.prevent="onSubmit">
        <p v-if="authStore.error" role="alert">{{ authStore.error }}</p>
        <UiInput
          v-model="email"
          name="email"
          label="Email"
          type="email"
          placeholder="Enter your email"
          :error="errors.email" />
        <UiInput
          v-model="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          :error="errors.password" />
        <UiButton type="submit" :disabled="!meta.valid || authStore.isLoading"
          >Login</UiButton
        >
      </form>
    </div>
    <div class="image-wrapper hidden-sm">
      <div class="promo-text promo-1">
        <h2>Brzo. Jednostavno. Besplatno.</h2>
        <p>
          Objavi oglas, poveži se s lokalnim majstorima i izaberi najbolju
          ponudu za svoj posao!
        </p>
      </div>
      <div class="promo-text promo-2">
        <h2>Bez provizije i skrivenih troškova</h2>
        <p>
          Prijavite se, pregledajte nove poslove i ugovorite idući posao u par
          klikova.
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  @media (max-width: 767px) {
    gap: 1rem;
    grid-template-columns: 1fr;
  }
}

.login-text {
  margin-bottom: 24px;
}

.login-divider {
  display: flex;
  align-items: center;
  text-align: center;
  margin: 24px 0;
  color: var(--secondary);
  font-size: 14px;
  font-weight: 500;
}

.login-divider::before,
.login-divider::after {
  content: '';
  flex: 1;
  border-bottom: 1px solid #e0e0e0;
}

.login-divider::before {
  margin-right: 16px;
}

.login-divider::after {
  margin-left: 16px;
}

.image-wrapper {
  height: 100%;
  background-image: url('/hero/hero-left.avif');
  background-size: cover;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}
img {
  width: 100%;
  height: auto;
}
.btn svg {
  width: 26px;
  left: -10px;
  position: relative;
}

/* Roditelj - drži sve unutra i skriva tekst izvan rubova slike */
.image-wrapper {
  position: relative;
  width: 100%;
  min-height: 250px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Zajednički stil za bijelu kućicu s tekstom */
.promo-text {
  position: absolute; /* Tekstovi su naslagani jedan preko drugog */
  background-color: rgba(255, 255, 255, 0.95);
  padding: 10px;
  border-radius: 8px;
  text-align: center;
  max-width: 85%;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
  margin: 30px;
}

/* PRVI TEKST */
.promo-1 {
  animation: skrolajPrviLijevoDesno 10s infinite ease-in-out;
}

/* DRUGI TEKST */
.promo-2 {
  animation: skrolajDrugiLijevoDesno 10s infinite ease-in-out;
}

/* --- ANIMACIJA ZA PRVI TEKST (Dolazak s lijeva -> Odlazak na desno) --- */
@keyframes skrolajPrviLijevoDesno {
  0% {
    transform: translateX(-120%); /* Počinje izvan ekrana LIJEVO */
    opacity: 0;
  }
  5%,
  45% {
    transform: translateX(0); /* Doklizi u sredinu i stoji za čitanje */
    opacity: 1;
  }
  50% {
    transform: translateX(120%); /* Odlazi van ekrana na DESNU stranu */
    opacity: 0;
  }
  50.001%,
  95% {
    transform: translateX(
      -120%
    ); /* U pozadini se neprimjetno teleportira nazad na LIJEVO */
    opacity: 0;
  }
  100% {
    transform: translateX(
      -120%
    ); /* Čeka spreman na lijevoj strani za novi krug */
    opacity: 0;
  }
}

/* --- ANIMACIJA ZA DRUGI TEKST (Dolazak s lijeva -> Odlazak na desno) --- */
@keyframes skrolajDrugiLijevoDesno {
  0%,
  50% {
    transform: translateX(
      -120%
    ); /* Prvih 5 sekundi stoji sakriven na LIJEVOJ strani */
    opacity: 0;
  }
  55%,
  95% {
    transform: translateX(0); /* Doklizi u sredinu nakon što prvi tekst ode */
    opacity: 1;
  }
  100% {
    transform: translateX(120%); /* Na kraju kruga odlazi na DESNU stranu */
    opacity: 0;
  }
}
</style>
