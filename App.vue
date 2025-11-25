<script setup lang="ts">
import { ref } from 'vue';
import Counter from './components/counter.vue';

const counters = ref<{ text: string; color: string }[]>([]);
const isLoading = ref(false);

const colorSet = [
  'red',
  'orange',
  'yellow',
  'lime',
  'green',
  'lightblue',
  'darkblue',
  'violet',
  'lightgrey',
  'cream'
];

function getRandomColorPromise(): Promise<string> {
  return new Promise((resolve) => {
    const randomInt = Math.floor(Math.random() * colorSet.length);
    const color = colorSet[randomInt] ?? 'lightgrey';
    resolve(color);
  });
}

async function getjoke(): Promise<string> {
  const response = await fetch('https://v2.jokeapi.dev/joke/Any?format=txt', {
    headers: {
      Accept: 'text/plain',
    },
  });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  // Response is plain text; use response.text() instead of response.json()
  const text = await response.text();
  return text;
}

async function demonstrate() {
  isLoading.value = true;
  try {
    const jokeText = await getjoke();
    const color = await getRandomColorPromise();
    counters.value = [{ text: jokeText, color }];
  } catch (err) {
    console.log('mislukt', err);
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="container">
    <button class="input" @click="demonstrate()" :disabled="isLoading">
      <span v-if="isLoading">Loading...</span>
      <span v-else>Generate a joke</span>
    </button>

      <div class="jokelist" v-if="counters.length !== 0">
        <div v-for="(counter, idx) in counters" :key="idx">
          <Counter :name="counter.text" :color="counter.color" />
        </div>
      </div>

    <div v-else>
      
    </div>
  </div>
</template>

<style scoped>
.container {
  font-size: 20px;
  background-color: rgb(184, 184, 184);
  height: auto;
  width: 99%;
  padding:10px;
}

.input{
  font-size: 15px;
  margin-bottom: 5px;
  border-radius: 5px;
}

.jokelist{
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr 
}
</style>

<!-- // onMounted = wanneer er iets word gemaakt.
// usetemplateref = getelementbyid -->