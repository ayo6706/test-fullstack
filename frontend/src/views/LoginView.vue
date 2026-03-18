<template>
  <div class="login-page">
    <!-- Left Panel -->
    <div class="left-panel">
      <div class="left-panel__header">
        <img :src="logoSrc" alt="Team Achieve Logo" class="left-panel__logo" />
      </div>
      
      <div class="left-panel__content">
        <div class="left-panel__hero">
          <img :src="heroSrc" alt="Happy team" class="left-panel__hero-image" />
        </div>

        <div class="left-panel__footer">
          <h3 class="left-panel__title">Team Achieve</h3>
          <p class="left-panel__tagline">Your perfect solution for funding your desires</p>
        </div>
      </div>
    </div>

    <!-- Right Panel -->
    <div class="right-panel">
      <div class="right-panel__form-wrapper">
        <h1 class="right-panel__heading">Welcome Back</h1>
        <p class="right-panel__subtext">
          Enter your email address and password to access your account.
        </p>

        <form @submit.prevent="handleLogin" class="login-form">
          <!-- Email Field -->
          <div class="form-group">
            <label for="email" class="form-label">
              Email Address <span class="required">*</span>
            </label>
            <input
              id="email"
              v-model="email"
              type="email"
              class="form-input"
              placeholder="Enter your email"
              required
            />
          </div>

          <!-- Password Field -->
          <div class="form-group">
            <label for="password" class="form-label">
              Password <span class="required">*</span>
            </label>
            <div class="password-wrapper">
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                class="password-toggle"
                @click="showPassword = !showPassword"
                aria-label="Toggle password visibility"
              >
                <svg v-if="!showPassword" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Remember Me & Forgot Password -->
          <div class="form-options">
            <div class="checkbox-container">
              <input type="checkbox" id="remember" v-model="rememberMe" class="checkbox-input" />
              <label for="remember" class="checkbox-label">Remember me</label>
            </div>
            <a href="#" class="forgot-link">Forgot Password?</a>
          </div>

          <div v-if="errorMessage" class="error-message">
            {{ errorMessage }}
          </div>

          <button type="submit" class="submit-btn" :disabled="isLoading">
            <span v-if="isLoading" class="spinner"></span>
            <span v-else>Sign in</span>
          </button>

          <p class="signup-text">
            Don't have an account? <a href="#" class="signup-link">Sign up</a>
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { AxiosError } from 'axios';
import api from '../services/api';
import logoSrc from '../assets/logo.png';
import heroSrc from '../assets/hero.png';
import type { LoginResponse } from '../types';

const email = ref('');
const password = ref('');
const showPassword = ref(false);
const rememberMe = ref(false);
const isLoading = ref(false);
const errorMessage = ref('');

const handleLogin = async () => {
  errorMessage.value = '';
  isLoading.value = true;

  try {
    const response = await api.post<LoginResponse>('/login', {
      email: email.value,
      password: password.value,
    });

    const { accessToken, user } = response.data;
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('user', JSON.stringify(user));
    alert(`Welcome, ${user.name}!`);
  } catch (error: unknown) {
    const axiosError = error as AxiosError<{ error?: string }>;
    if (axiosError.response?.data?.error) {
      errorMessage.value = axiosError.response.data.error;
    } else {
      errorMessage.value = 'An error occurred. Please check your credentials.';
    }
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.login-page {
  display: flex;
  min-height: 100vh;
  background: #ffffff;
}

/* ============ LEFT PANEL ============ */
.left-panel {
  display: none;
  flex: 0 0 45%;
  flex-direction: column;
  background: #F8EAFF; /* Figma background */
  padding: 2.5rem;
  position: relative;
}

.left-panel__header {
  width: 100%;
  margin-bottom: 2rem;
}

.left-panel__logo {
  height: 90px;
  object-fit: contain;
}

.left-panel__content {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.left-panel__hero {
  width: 100%;
  max-width: 440px;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
}

.left-panel__hero-image {
  width: 100%;
  display: block;
  object-fit: cover;
}

.left-panel__footer {
  text-align: center;
}

.left-panel__title {
  font-family: 'Lora', serif;
  font-size: 20px;
  font-weight: 700;
  line-height: 30px;
  color: #61227D;
  margin-bottom: 0.5rem;
  letter-spacing: 0px;
}

.left-panel__tagline {
  font-family: 'Lora', serif;
  font-size: 18px;
  font-weight: 700;
  line-height: 28px;
  color: #475569;
  letter-spacing: 0px;
  opacity: 0.8;
}

/* ============ RIGHT PANEL ============ */
.right-panel {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.right-panel__form-wrapper {
  width: 100%;
  max-width: 440px;
}

.right-panel__heading {
  font-family: 'Lora', serif; /* Correct font */
  font-size: 32px; /* Exact size */
  font-weight: 700; /* Bold */
  line-height: 48px; /* Exact line height */
  letter-spacing: 0px;
  color: #61227D; /* Correct color */
  margin-bottom: 0.5rem;
  text-align: center;
}

.right-panel__subtext {
  text-align: center;
  color: #64748b;
  font-size: 0.95rem;
  margin-bottom: 2.5rem;
  opacity: 0.9;
}

/* ============ FORM ============ */
.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-family: 'Noto Sans', sans-serif;
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: #1e293b;
  letter-spacing: 0px;
}

.required {
  color: #ef4444;
}

.form-input {
  width: 100%;
  padding: 0.85rem 1rem;
  border: 1.5px solid #E2E8F0;
  border-radius: 10px;
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s;
}

.form-input:focus {
  border-color: #61227D;
}

.password-wrapper {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  display: flex;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: -0.5rem;
}

.checkbox-container {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.checkbox-input {
  width: 18px;
  height: 18px;
  accent-color: #61227D;
  cursor: pointer;
}

.checkbox-label {
  font-size: 0.9rem;
  color: #64748b;
  cursor: pointer;
}

.forgot-link {
  font-size: 0.9rem;
  color: #61227D;
  text-decoration: none;
  font-weight: 500;
}

.error-message {
  color: #ef4444;
  font-size: 0.875rem;
  text-align: center;
  margin-top: -0.5rem;
}

.submit-btn {
  width: 100%;
  padding: 1.1rem;
  background: #61227D; /* Correct color */
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}

.submit-btn:hover {
  background: #4d1a63;
}

.submit-btn:active {
  transform: scale(0.99);
}

.signup-text {
  text-align: center;
  font-size: 0.95rem;
  color: #64748b;
}

.signup-link {
  color: #61227D;
  font-weight: 700;
  text-decoration: none;
}

.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  display: inline-block;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (min-width: 900px) {
  .left-panel {
    display: flex;
  }
}

@media (max-width: 899px) {
  .right-panel__form-wrapper::before {
    content: '';
    display: block;
    width: 140px;
    height: 70px;
    margin: 0 auto 2.5rem;
    background: url('../assets/logo.png') center / contain no-repeat;
  }
}
</style>
