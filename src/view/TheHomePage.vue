<template>
  <p class="text-center pt-10 text-2xl text-white">{{ categoryMap[category].name }}</p>
  <div
    class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-10 p-10"
  >
    <div
      v-for="(value, index) in movie"
      :key="index"
      class="w-50 transition-all duration-300 group hover:scale-95"
      @click="goToMovie(value.id)"
    >
      <div class="h-70 border relative group">
        <img
          :src="
            value.poster_path
              ? 'https://image.tmdb.org/t/p/w500' + value.poster_path
              : './src/image/no_image.jpg'
          "
          alt=""
          class="h-full opacity-90 object-cover w-full transition-all duration-300 group-hover:opacity-60"
        />

        <div class="absolute top-1 w-full flex items-center justify-between px-2 z-10">
          <div class="flex items-center bg-stone-800 px-2">
            <svg
              width="20"
              height="20"
              viewBox="0 0 270 270"
              fill="#FFCC00"
              xmlns="http://www.w3.org/2000/svg"
              class="size-4 md:size-5"
            >
              <path
                d="M164.415 83.4199C167.401 89.8938 173.536 94.351 180.616 95.1904L244.428 102.757L197.25 146.386C192.016 151.226 189.672 158.439 191.062 165.432L203.585 228.459L147.513 197.072L146.926 196.756C141.016 193.695 133.984 193.695 128.074 196.756L127.487 197.072L71.4141 228.459L83.9385 165.432C85.3279 158.439 82.9842 151.226 77.75 146.386L30.5713 102.757L94.3838 95.1904C101.464 94.351 107.599 89.8938 110.585 83.4199L137.5 25.0693L164.415 83.4199Z"
                stroke="#FFCC00"
                stroke-width="21"
              />
            </svg>
            <p class="text-base md:text-lg text-white ml-1">
              {{ Math.round(value.vote_average * 10) / 10 }}
            </p>
          </div>

          <div>
            <svg
              width="30"
              height="30"
              viewBox="0 0 24 24"
              @click.stop="toggleFavorite(value.id)"
              :fill="fanMovie.includes(value.id) ? '#ff0000' : 'none'"
              xmlns="http://www.w3.org/2000/svg"
              class="size-5 md:size-6"
            >
              <path
                d="M16.5 4C19.0277 4 21 5.97228 21 8.5C21 10.0615 20.3066 11.5567 18.8818 13.2998C17.4459 15.0565 15.3736 16.9403 12.7793 19.2979C12.3413 19.6935 11.6659 19.6926 11.2236 19.29L10.5498 20.0303L11.2217 19.2891C8.62661 16.9359 6.55418 15.0535 5.11816 13.2979C3.69361 11.5562 3 10.0615 3 8.5C3 5.97228 4.97228 4 7.5 4C8.93712 4 10.3319 4.674 11.2383 5.73828L12 6.63281L12.7617 5.73828C13.6681 4.674 15.0629 4 16.5 4Z"
                stroke="#FF0000"
                stroke-width="2"
              />
            </svg>
          </div>
        </div>

        <div
          class="w-full h-full top-0 absolute justify-center items-center hidden group-hover:flex transition-all duration-300 group-hover:scale-95"
        >
          <div class="bg-white p-3 rounded-full">
            <svg width="40" height="40" viewBox="-50 0 800 800" xmlns="http://www.w3.org/2000/svg">
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M697.572 358.687L154.8 8.88578C122.6 -8.45708 85.7144 -6.6568 85.7144 55.6003V744.401C85.7144 801.316 125.286 810.287 154.8 791.116L697.572 441.315C719.915 418.486 719.915 381.516 697.572 358.687Z"
                fill="#282550"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-if="!loading && movie.length === 0" class="text-center text-gray-400 py-10">
    No movies found
  </div>

  <div ref="loader" class="h-10 w-full"></div>

  <div v-if="loading" class="h-20 w-full flex justify-center py-5">
    <div
      class="h-25 w-25 border-10 rounded-full border-gray-700 border-t-slate-900 animate-spinner"
    ></div>
  </div>
</template>

<script setup>
import { API_TOKEN, toggleFavorite, fanMovie, categoryTransfer } from '@/info'
import axios from 'axios'
import { ref, onMounted, watch } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const movie = ref([])
const page = ref(1)
const loading = ref(false)
const loader = ref(null)
const category = ref('now_playing')

const categoryMap = {
  now_playing: { key: 'now_playing', name: 'Now playing', type: 'movie', endpoint: 'now_playing' },
  Top_rated: { key: 'top_rated', name: 'Top rated', type: 'movie', endpoint: 'top_rated' },
  popular: { key: 'popular', name: 'Popular', type: 'movie', endpoint: 'popular' },
  upcoming: { key: 'upcoming', name: 'Upcoming', type: 'movie', endpoint: 'upcoming' },
  horror: { key: 'horror', name: 'Horror', type: 'genre', id: 27 },
  action: { key: 'action', name: 'Action', type: 'genre', id: 28 },
  thriller: { key: 'thriller', name: 'Thriller', type: 'genre', id: 53 },
  fantasy: { key: 'fantasy', name: 'Fantasy', type: 'genre', id: 14 },
  sport: { key: 'sport', name: 'Sport', type: 'genre', id: 37 },
  history: { key: 'history', name: 'History', type: 'genre', id: 36 },
}

function goToMovie(i) {
  router.push({ name: 'Movie', params: { id: i } })
}

async function getData() {
  if (loading.value) return
  loading.value = true

  const cat = categoryMap[category.value]
  let url = ''
  let params = { language: 'en-US', page: page.value }

  if (cat.type == 'movie') {
    url = `https://api.themoviedb.org/3/movie/${cat.endpoint}`
  } else if (cat.type == 'genre') {
    url = `https://api.themoviedb.org/3/discover/movie`
    params.with_genres = cat.id
  }

  try {
    const res = await axios.get(url, {
      headers: { Authorization: `Bearer ${API_TOKEN}` },
      params,
    })
    const newMovies = res.data.results.filter((m) => !movie.value.some((old) => old.id === m.id))
    movie.value.push(...newMovies)
  } catch (error) {
    console.error(error)
  } finally {
    loading.value = false
  }
}

function changeCategory(item) {
  category.value = item
  page.value = 1
  movie.value = []
  getData()
}

watch(
  () => categoryTransfer.value,
  (item) => changeCategory(item),
)

onMounted(() => {
  getData()

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !loading.value) {
        page.value++
        getData()
      }
    },
    { threshold: 1 },
  )
  if (loader.value) {
    observer.observe(loader.value)
  }
})
</script>
