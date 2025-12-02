<script setup lang="ts">
import { ref, onMounted } from 'vue';

type Joke = { id: string; text: string };

const jokeText = ref('');
const createdJokes = ref<Joke[]>([]);

const STORAGE_KEY = 'savedJokes';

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

function saveJokeToStorage(text: string) {
    const saved = loadSaved();
    const joke: Joke = { id: String(Date.now()), text };
    saved.unshift(joke);
    persistSaved(saved);
}

function handleSubmit() {
    if (!jokeText.value.trim()) return;
    const joke: Joke = { id: String(Date.now()), text: jokeText.value.trim() };
    createdJokes.value.unshift(joke);
    saveJokeToStorage(joke.text);
    jokeText.value = '';
}

// function exportSaved() {
//     const saved = loadSaved();
//     const blob = new Blob([JSON.stringify(saved, null, 2)], { type: 'application/json' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     const ts = new Date().toISOString().slice(0,19).replace(/[:T]/g,'-');
//     a.href = url;
//     a.download = `jokes-${ts}.json`;
//     document.body.appendChild(a);
//     a.click();
//     a.remove();
//     URL.revokeObjectURL(url);
// }

onMounted(() => {
    createdJokes.value = loadSaved();
});
</script>

<template>
    <div class="create">
        <h2>Create a New Joke</h2>
        <form @submit.prevent="handleSubmit">
        <textarea
            v-model="jokeText"
            placeholder="Enter your joke here..."
            rows="5"
        ></textarea>
        <div style="display:flex;gap:0.5rem;align-items:center;margin-top:0.5rem">
            <button type="submit">Submit & Save</button>
            <!-- <button type="button" @click="exportSaved">Export Saved Jokes</button> -->
        </div>
        </form>

        <section>
        <!-- <h3 style="text-align: center;">Your saved jokes</h3>
        <div v-if="createdJokes.length === 0" style="text-align: center;">No jokes yet</div>
        <ul v-else>
            <li v-for="j in createdJokes" :key="j.id" style="margin:0.5rem 0;padding:0.5rem;background:#f7f7f7;border-radius:6px">
            {{ j.text }}
            </li>
        </ul> -->
        </section>
    </div>
</template>

<style scoped>
.create {
    display:flex;
    flex-direction:column;
    align-items:center;
}

textarea {
    width: 100%;
    border: 1px solid #ccc;
    border-radius: 5px;
    font-family: Arial, sans-serif;
}

button {
    margin-top: 1rem;
    padding: 0.5rem 1.5rem;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    display:flex;
    flex-direction:column;
    align-items:center;
}

button:hover {
    background-color: #0056b3;
}
</style>
