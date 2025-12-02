<script setup lang="ts">
import { ref, onMounted } from 'vue';

type Joke = { id: string; text: string };
const STORAGE_KEY = 'savedJokes';

const savedJokes = ref<Joke[]>([]);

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

function removeJoke(id: string) {
    savedJokes.value = savedJokes.value.filter(j => j.id !== id);
    persistSaved(savedJokes.value);
}

function handleFileImportEvent(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.item(0) ?? null;
    handleFileImport(file);
}

function handleFileImport(file: File | null) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
        try {
        const parsed = JSON.parse(String(reader.result)) as Joke[];
        // merge, dedupe by id
        const map = new Map(savedJokes.value.map(j => [j.id, j]));
        for (const j of parsed) map.set(j.id, j);
        savedJokes.value = Array.from(map.values());
        persistSaved(savedJokes.value);
        } catch (err) {
        console.error('Invalid JSON file', err);
        alert('Failed to import: invalid file format');
        }
    };
    reader.readAsText(file);
}

onMounted(() => {
  savedJokes.value = loadSaved();
});
</script>

<template>
    <div class="favorites">
        <h2>Favorite Jokes</h2>

        <!-- <div style="margin-bottom:1rem">
        <div style="text-align: center;">Import saved jokes</div><br>
        <input type="file" accept="application/json" @change="handleFileImportEvent" />
        </div> -->

        <div v-if="savedJokes.length === 0">No favorites saved yet</div>
        <ul v-else>
        <li v-for="j in savedJokes" :key="j.id" class="fav-item">
            <div class="fav-text">{{ j.text }}</div>
            <div class="fav-actions">
            <button @click="removeJoke(j.id)">Unfavorite</button>
            </div>
        </li>
        </ul>
    </div>
</template>

<style scoped>
.favorites {
    display:flex;
    flex-direction:column;
    align-items:center;
}

ul {
    list-style: none;
    padding: 0;
}

.fav-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.5rem;
    padding-left: 1rem;
    background: #f0f0f0;
    border-radius: 5px;
}

.fav-actions button {
    background: #e74c3c;
    color: white;
    border: none;
    margin-left: 10px;
    padding: 0.4rem 0.6rem;
    border-radius: 4px;
    cursor: pointer;
}

.fav-actions button:hover {
    opacity: 0.9;
}
</style>
