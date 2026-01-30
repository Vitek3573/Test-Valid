<template>
  <form @submit.prevent="submit">
    <div>
      <input v-model="form.email" placeholder="Email" />
      <div v-if="fields.email.touched">
        <div v-for="error in fields.email.errors" :key="error">
          {{ error }}
        </div>
      </div>
    </div>

    <div>
      <input type="password" v-model="form.password" placeholder="Password" />
      <div v-if="fields.password.touched">
        <div v-for="error in fields.password.errors" :key="error">
          {{ error }}
        </div>
      </div>
    </div>

    <button :disabled="loading">Submit</button>
  </form>

  <div v-if="success">Успешно!</div>
  <div v-if="error">{{ error }}</div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { useFormValidation, required, minLength, email } from '@/composables/validation'
import { useHttp } from '@/composables/http'

const form = reactive({
  email: '',
  password: ''
})

const { fields, validateForm } = useFormValidation(form, {
  email: [required(), email()],
  password: [required(), minLength(6)]
})

const { execute, loading, success, error } = useHttp<any, typeof form>()

const submit = async () => {
  const isValid = await validateForm()
  if (!isValid) return

  await execute({
    url: '/api/login',
    method: 'POST',
    body: form
  })
}
</script>
