<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2 class="title">Expense Tracker Login</h2>

      <input v-model="email" placeholder="Email" class="input" />
      <input v-model="password" type="password" placeholder="Password" class="input" />

      <button @click="login" class="login-btn">Login</button>

      <p class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'

const email = ref('')
const password = ref('')
const error = ref('')
const router = useRouter()

async function login() {
  try {
    const response = await api.post('/auth/login', {
      email: email.value,
      password: password.value
    })

    const user = response.data

    localStorage.setItem('user', JSON.stringify(user))

    if (user.role === 'ADMIN') {
      router.push('/admin')
    } else {
      router.push('/dashboard')
    }

  } catch (err) {
    error.value = 'Invalid credentials'
  }
}
</script>

<style scoped>

.auth-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #3b82f6, #6366f1);
}

.auth-card {
  background: white;
  padding: 40px;
  border-radius: 10px;
  width: 320px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

.title {
  text-align: center;
  margin-bottom: 10px;
}

.input {
  padding: 10px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}

.input:focus {
  outline: none;
  border-color: #3b82f6;
}

.login-btn {
  padding: 10px;
  border: none;
  border-radius: 6px;
  background: #3b82f6;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.login-btn:hover {
  background: #2563eb;
}

.error {
  color: red;
  text-align: center;
  font-size: 14px;
}

</style>