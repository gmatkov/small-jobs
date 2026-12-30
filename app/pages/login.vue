<script setup lang="ts">
const route = useRoute();

const loginMessages: Record<string, string> = {
  create_job:
    'Za objavu oglasa morate biti prijavljeni. Prijavite se ili registrirajte.',
  general: 'Za pristup ovoj stranici potrebna je prijava.',
};

const alertMessage = computed(() => {
  const messageKey = route.query.message as string;
  if (!messageKey) return null;
  return loginMessages[messageKey] || loginMessages.general;
});

const redirectTo = computed(() => {
  const redirect = route.query.redirect;
  if (
    typeof redirect === 'string' &&
    redirect.startsWith('/') &&
    !redirect.startsWith('//') &&
    !/[\\\u0000-\u001f\u007f]/.test(redirect)
  ) {
    return redirect;
  }
  return '/dashboard';
});
</script>
<template>
  <AuthLoginForm :message="alertMessage" :redirect="redirectTo" />
</template>
