<template>
  <div
    class="h-full w-full bg-slate-800 self-center grid gap-10 px-10 pt-25 pb-5 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
  >
    <div v-for="value in movie" :key="value" class="bg-red-400 h-60 w-50 relative black-opacity">
      {{ value }}
    </div>
  </div>
</template>

<script setup>
import ref from 'vue'
import axios from 'axios'
const movie = [
  'project1',
  'project2',
  'project3',
  'project4',
  'project5',
  'project6',
  'project7',
  'project8',
  'project9',
  'project10',
  'project11',
  'project12',
  'project6',
  'project7',
  'project8',
  'project9',
  'project10',
  'project11',
  'project12',
]

let theMovies = ref([])
const API_TOKEN =
  'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZTBmOTZhZGJhYTNmNTUzMzg3Y2E2NmY5ZDhkYjM0MiIsIm5iZiI6MTc1NjcyODU4OC45NDIwMDAyLCJzdWIiOiI2OGI1OGQwYzM3ODg5YjhjNTcxZjI4OWMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.BhtG0hpDI_8dPQ5J7qBYSse0UQfsKIKYQIvyvnpqaE8'
async function getData() {
  const res = await axios.get('https://api.themoviedb.org/3/network/3', {
    headers: {
      Authorization: ` Bearer ${API_TOKEN}`,
    },
  })
  try {
    theMovies.value = res.data
  } catch (error) {
    console.log(error)
  }
}

getData()
</script>
