<script setup lang="ts">
import { ref } from 'vue';
import Counter from '../components/counter.vue';

type Joke = { id: string; text: string };

const counters = ref<{ text: string; color: string }[]>([]);
const isLoading = ref(false);
const saveMessage = ref('');

const STORAGE_KEY = 'savedJokes';

const blacklistFlags = ref({
  nsfw: false,
  religious: false,
  political: false,
  racist: false,
  sexist: false,
  explicit: false
});

function loadSaved(): Joke[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) as Joke[] : [];
  } catch (e) {
    console.error('Failed to parse saved jokes', e);
    return [];
  }
}

function persistSaved(jokes: Joke[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(jokes));
}

function saveJoke() {
  if (counters.value.length === 0) return;
  const current = counters.value[0];
  if (!current) return;
  const jokeText = current.text;
  const saved = loadSaved();
  const joke: Joke = { id: String(Date.now()), text: jokeText };
  saved.unshift(joke);
  persistSaved(saved);
  saveMessage.value = 'joke favorited!';
  setTimeout(() => {
    saveMessage.value = '';
  }, 2000);
}

const colorSet = [
  'red',
  'orange',
  'yellow',
  'lime',
  'green',
  'lightblue',
  'blue',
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
  // Build blacklist flags from selected filters
  const selectedFlags = Object.entries(blacklistFlags.value)
    .filter(([_, checked]) => checked)
    .map(([flag, _]) => flag)
    .join(',');
  
  const url = selectedFlags 
    ? `https://v2.jokeapi.dev/joke/Any?blacklistFlags=${selectedFlags}&format=txt`
    : 'https://v2.jokeapi.dev/joke/Any?format=txt';
  
  const response = await fetch(url, {
    headers: {
      Accept: 'text/plain',
    },
  });
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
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

    <div class="filters">
      <label><input type="checkbox" v-model="blacklistFlags.nsfw" /> NSFW</label>
      <label><input type="checkbox" v-model="blacklistFlags.religious" /> Religious</label>
      <label><input type="checkbox" v-model="blacklistFlags.political" /> Political</label>
      <label><input type="checkbox" v-model="blacklistFlags.racist" /> Racist</label>
      <label><input type="checkbox" v-model="blacklistFlags.sexist" /> Sexist</label>
      <label><input type="checkbox" v-model="blacklistFlags.explicit" /> Explicit</label>
    </div>

    <div class="jokelist" v-if="counters.length !== 0">
      <div v-for="(counter, idx) in counters" :key="idx" class="jokesurround">
        <Counter :name="counter.text" :color="counter.color" />
      </div>
    </div>

    <div class="save-row" v-if="counters.length !== 0">
      <button class="input" style="background-color: gold;" @click="saveJoke">&#9734;</button><br>
      <span v-if="saveMessage" class="save-msg">{{ saveMessage }}</span>
    </div>

  </div>
</template>

<style scoped>
.container {
    font-size: 20px;
    width: 100%;
    padding-top:10px;
    display:flex;
    flex-direction:column;
    align-items:center;
    gap:1rem;
}

.input{
    font-size: 15px;
    padding: 0.5rem 1rem;
    background-color: #9900ff;
    color: white;
    text-decoration: none;
    border-radius: 5px;
    border: none;
    cursor: pointer;
}

.filters {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.filters label {
    display: flex;
    align-items: center;
    gap: 0.35rem;
    cursor: pointer;
    font-size: 0.95rem;
}

.filters input[type="checkbox"] {
    cursor: pointer;
}

.save-row{
    display:flex;
    align-items:center;
    gap:0.5rem;
}

.jokelist{
    display:flex;
    justify-content:center;
    gap:1rem;
    width:100%;
}

.jokesurround{
  display:flex;
  justify-content:center;
  align-items:center;
  width:100%;
  max-width:720px;
}

.save-row{
  display:flex;
  justify-content:center;
  align-items:center;
  gap:0.5rem;
  margin-top: 0.5rem;
}
</style>
