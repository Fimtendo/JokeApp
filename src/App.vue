<script setup lang="ts">
import { RouterLink } from 'vue-router';
</script>

<template>
  <div class="navigation">
    <h1>JokeApp</h1>
    <nav>
      <RouterLink to="/" class="nav-button">Home</RouterLink>
      <RouterLink to="/generate" class="nav-button">Generate</RouterLink>
      <RouterLink to="/favorites" class="nav-button">Favorites</RouterLink>
      <RouterLink to="/create" class="nav-button">Create</RouterLink>
    </nav>
    <router-view />
  </div>
</template>

<style scoped>
.navigation {
  padding: 1rem;
  background-color: #007a88;
  border-bottom: 1px solid #dee2e6;
  height: auto;
  min-height: 800px;
}

h1{
  text-align: center;
  margin-bottom: 1rem;
}

nav {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  margin: 1rem 0;
  flex-wrap: wrap;
}

.nav-button {
  padding: 0.5rem 1rem;
  background-color: #9900ff;
  color: white;
  text-decoration: none;
  border-radius: 5px;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s;
}

.nav-button:hover {
  background-color: #0056b3;
}
</style>