<script lang="ts" setup>
import { useForm } from 'vee-validate';
import { toTypedSchema } from '@vee-validate/zod';
import { z } from 'zod';
import type { RegisterPayload } from '~/types/auth';

const schema = toTypedSchema(
  z
    .object({
      firstName: z.string().min(3, 'Minimalno 3 znaka'),
      lastName: z.string().min(3, 'Minimalno 3 znaka'),
      email: z.email('Unesite važeći email'),
      password: z.string().min(6, 'Minimalno 6 znakova'),
      confirmPassword: z.string().min(6, 'Minimalno 6 znakova'),
      postalCode: postalCodeSchema,
      city: z.string().min(3, 'Minimalno 3 znaka'),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: 'Lozinke se ne podudaraju',
      path: ['confirmPassword'],
    }),
);

const { defineField, errors, handleSubmit, meta } = useForm({
  validationSchema: schema,
});

const [firstName] = defineField('firstName');
const [lastName] = defineField('lastName');
const [email] = defineField('email');
const [password] = defineField('password');
const [confirmPassword] = defineField('confirmPassword');
const [postalCode] = defineField('postalCode');
const [city] = defineField('city');

const authStore = useAuthStore();
const userType = ref<'client' | 'provider'>('client');

const onSubmit = handleSubmit(async (values) => {
  const payload: RegisterPayload = {
    email: values.email,
    password: values.password,
    firstName: values.firstName,
    lastName: values.lastName,
    phone: '+38598890553',
    city: values.city,
    postalCode: values.postalCode,
    userType: userType.value,
  };

  try {
    await authStore.register(payload);
  } catch (err) {
    console.log('Registration failed', err);
  }
});

watch(userType, () => {
  console.log(userType.value, 'ussertype');
});
</script>

<template>
  <div>
    <h1>Napravi račun</h1>
    <UiUserTypeToggle v-model="userType" />
    <form @submit="onSubmit">
      <UiInput
        v-model="firstName"
        name="firstName"
        placeholder="Unesite svoje ime"
        label="Vaše ime:"
        type="text"
        :error="errors.firstName" />
      <UiInput
        v-model="lastName"
        name="lastName"
        placeholder="Unesite svoje prezime"
        label="Vaše prezime:"
        type="text"
        :error="errors.lastName" />
      <UiInput
        v-model="email"
        name="email"
        placeholder="Unesite važeći email"
        label="Vaš email"
        type="text"
        :error="errors.email" />
      <UiInput
        v-model="password"
        name="password"
        placeholder="Unesite lozinku"
        label="Lozinka"
        type="password"
        :error="errors.password" />
      <UiInput
        v-model="confirmPassword"
        name="confirmPassword"
        placeholder="Ponovite istu lozinku"
        label="Ponovite lozinku"
        type="password"
        :error="errors.confirmPassword" />
      <UiInput
        v-model="postalCode"
        name="postalCode"
        placeholder="Unesite poštanski broj"
        label="Poštanski broj"
        type="text"
        inputmode="numeric"
        :maxlength="5"
        :error="errors.postalCode" />
      <UiInput
        v-model="city"
        name="city"
        placeholder="Unesite grad"
        label="Unesite grad"
        :error="errors.city" />
      <UiButton
        type="submit"
        variant="primary"
        :disabled="!meta.dirty || !meta.valid"
        >Submit</UiButton
      >
    </form>
  </div>
</template>
