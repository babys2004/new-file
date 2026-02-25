import { ref, watch } from 'vue'
export let categoryTransfer = ref('')
export let sort = ref([])
export let search = ref('')
export let results = ref([])
export let loading = ref(false)
export let filterActive = ref(false)
export let searchResults = ref(getRes())
export const API_TOKEN =
  'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZTBmOTZhZGJhYTNmNTUzMzg3Y2E2NmY5ZDhkYjM0MiIsIm5iZiI6MTc1NjcyODU4OC45NDIwMDAyLCJzdWIiOiI2OGI1OGQwYzM3ODg5YjhjNTcxZjI4OWMiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.BhtG0hpDI_8dPQ5J7qBYSse0UQfsKIKYQIvyvnpqaE8'
export const movie = ref([])
export let genre = ref({})

export function toggleFavorite(item) {
  if (fanMovie.value.includes(item)) {
    fanMovie.value = fanMovie.value.filter((i) => i !== item)
  } else {
    fanMovie.value.push(item)
  }
}

export let fanMovie = ref(getFan())

function saveFan() {
  localStorage.setItem('fan', JSON.stringify(fanMovie.value))
}
function saveRes() {
  localStorage.setItem('res', JSON.stringify(searchResults.value))
}

function getRes() {
  const res = JSON.parse(localStorage.getItem('res'))
  return res || []
}
function getFan() {
  const fan = JSON.parse(localStorage.getItem('fan'))
  return fan || []
}

watch(fanMovie, saveFan, { deep: true })
watch(searchResults, saveRes, { deep: true })
