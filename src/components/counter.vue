<script setup lang="ts">

const props = defineProps<{ name: string; color: string }>();

</script>

<template>
    <div class="jokecontainer" :style="{ backgroundColor: props.color }">
      <h1>{{ props.name }}</h1>
    </div>
</template>

<style scoped>

.jokecontainer {
  color: #000;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 720px;
  min-height: 80px;
  border-radius : 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

h1{
  text-align: center;
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.3;
}

.input{
  font-size: 15px;
  margin-bottom: 5px;
  border-radius: 5px;
}
</style>


<!-- // onMounted = wanneer er iets word gemaakt.
// usetemplateref = getelementbyid -->