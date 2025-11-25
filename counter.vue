<script setup lang="ts">

// Accept name and color as props
const props = defineProps<{ name: string; color: string }>();

</script>

<template>
    <div class="jokecontainer" :style="{ backgroundColor: props.color }">
      <div>{{ props.name }}</div>
    </div>
</template>
<style scoped>

.jokecontainer {
    border-radius: 10px;
    color:#000;
    margin: 5px;
    font-size: 20px;
    padding: 5px
} 

.input{
  font-size: 15px;
  margin-bottom: 5px;
  border-radius: 5px;
}
</style>