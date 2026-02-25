<template>
  <div
    class="w-full bg-gradient-to-t from-slate-700 to-slate-800 h-20 px-3 md:px-6 flex items-center justify-between text-white fixed top-0 z-50"
  >
    <div class="flex items-center text-nowrap md:gap-x-5">
      <div
        class="text-xl p-1.5 text-yellow-500 font-bold cursor-pointer hover:underline active:opacity-70"
        @click="goTo('/')"
      >
        KinoTV
      </div>
      <div>
        <div class="relative w-10 text-center md:hidden flex justify-center">
          <button
            @:click="
              {
                ;(openMenu = !openMenu), (search = ''), (category = false), (genre = false)
              }
            "
            class="hover:border p-2 bg-gradient-to-b from-stone-800 to-black cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
          <div
            class="absolute top-11 -left-5 flex flex-col items-center transition-all duration-300 overflow-hidden"
            :class="openMenu ? 'h-25' : 'h-0'"
          >
            <button
              class="hover:border h-8 cursor-pointer bg-gradient-to-b from-stone-800 to-black w-full"
              @click="goTo('/')"
            >
              Home
            </button>

            <button
              class="hover:border h-8 w-full py-1 cursor-pointer bg-gradient-to-b from-stone-800 to-black"
              @click="((category = !category), (genre = false))"
            >
              Category
            </button>
            <button
              class="hover:border h-8 cursor-pointer w-full px-4.5 bg-gradient-to-b from-stone-800 to-black"
              @click="((genre = !genre), (category = false))"
            >
              Genre
            </button>
          </div>
        </div>
        <div class="absolute left-37 md:hidden" :class="category ? 'top-24' : 'top-32'">
          <ul
            class="bg-black w-full overflow-hidden transition-all duration-300 z-20"
            :class="genre ? 'h-62' : 'h-0'"
          >
            <li
              v-for="btn in genreButton"
              class="p-2 cursor-pointer"
              :key="btn"
              @click="(updateMovie(btn.src), (genre = false))"
            >
              {{ btn.name }}
            </li>
          </ul>
          <ul
            class="w-full bg-black transition-all duration-300 z-20 overflow-hidden"
            :class="category ? 'h-40' : 'h-0'"
          >
            <li
              v-for="btn in categoryButton"
              class="p-2 cursor-pointer"
              :key="btn"
              @click="(updateMovie(btn.src), (category = false))"
            >
              {{ btn.name }}
            </li>
          </ul>
        </div>
        <div class="hidden gap-x-2 md:flex">
          <div>
            <button
              class="hover:border w-15 py-1 cursor-pointer bg-gradient-to-b from-stone-800 to-black"
              @click="goTo('/')"
            >
              Home
            </button>
          </div>
          <div class="relative justify-center w-27 flex">
            <button
              class="hover:border w-full py-1 cursor-pointer bg-gradient-to-b from-stone-800 to-black"
              @click="((category = !category), (genre = false))"
            >
              Category
            </button>
            <ul
              class="absolute top-7 left-0 w-full bg-black overflow-hidden transition-all duration-300 z-20"
              :class="category ? 'h-40' : 'h-0'"
            >
              <li
                v-for="btn in categoryButton"
                class="p-2 cursor-pointer"
                :key="btn"
                @click="(updateMovie(btn.src), (category = false))"
              >
                {{ btn.name }}
              </li>
            </ul>
          </div>
          <div class="relative justify-center w-20 flex">
            <button
              class="hover:border cursor-pointer w-full px-4.5 bg-gradient-to-b from-stone-800 to-black"
              @click="((genre = !genre), (category = false))"
            >
              Genre
            </button>
            <ul
              class="absolute top-7 left-0 bg-black w-full overflow-hidden transition-all duration-300 z-20"
              :class="genre ? 'h-62' : 'h-0'"
            >
              <li
                v-for="btn in genreButton"
                class="p-2 cursor-pointer"
                :key="btn"
                @click="(updateMovie(btn.src), (genre = false))"
              >
                {{ btn.name }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="relative flex items-center w-full mx-2 lg:mx-10">
      <div class="relative w-full">
        <input
          type="text"
          class="bg-gray-500 w-full text-black py-2 px-3 rounded-l-lg inset-shadow-sm transition-all duration-300 hover:inset-shadow-neutral-900/50 outline-none"
          placeholder="Search"
          v-model="search"
          @click="
            {
              ;(searchActive = true), (openMenu = false)
            }
          "
          @keyup="showHint()"
          @keypress.enter="goToSearch()"
        />
        <div
          v-if="search"
          class="my-scroll absolute w-full max-h-100 overflow-y-auto bg-neutral-700 rounded-b-lg text-white shadow-lg"
        >
          <div class="grid grid-cols-1 justify-between lg:grid-cols-2">
            <div v-for="value in hints" :key="value" class="w-full p-1 lg:p-3 text-white">
              <div
                class="border-b py-1 xl:p-3 flex max-w-100 items-center justify-between hover:bg-gray-500 cursor-pointer"
                @click="goToMovie(value)"
              >
                <div class="flex items-center gap-x-2">
                  <img
                    :src="
                      value.poster_path
                        ? 'https://image.tmdb.org/t/p/w500' + value.poster_path
                        : './src/image/no_image.jpg'
                    "
                    alt=""
                    class="h-15 xl:h-30 transition-all duration-300 group-hover:opacity-60 mr-2"
                  />
                  <div>
                    <p class="text-sm xl:text-base">
                      {{ value.title || value.name || 'not found' }} ({{
                        value['release_date'].slice(0, 4)
                      }})
                    </p>
                  </div>
                </div>
                <div>
                  <div class="flex gap-x-2 items-center">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 270 270"
                      fill="#FFCC00"
                      xmlns="http://www.w3.org/2000/svg"
                      class="size-4 xl:size-6"
                    >
                      <path
                        d="M164.415 83.4199C167.401 89.8938 173.536 94.351 180.616 95.1904L244.428 102.757L197.25 146.386C192.016 151.226 189.672 158.439 191.062 165.432L203.585 228.459L147.513 197.072L146.926 196.756C141.016 193.695 133.984 193.695 128.074 196.756L127.487 197.072L71.4141 228.459L83.9385 165.432C85.3279 158.439 82.9842 151.226 77.75 146.386L30.5713 102.757L94.3838 95.1904C101.464 94.351 107.599 89.8938 110.585 83.4199L137.5 25.0693L164.415 83.4199Z"
                        stroke="#FFCC00"
                        stroke-width="21"
                      />
                    </svg>
                    <div class="text-nowrap text-xs xl:text-base">
                      <p>{{ Math.round(value.vote_average * 10) / 10 || 0 }} / 10</p>
                      <p class="text-xs xl:text-base text-right">({{ value.vote_count || 0 }})</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p
              @click="goToSearch()"
              v-if="hints.length != 0"
              class="text-center py-5 text-xl hover:underline cursor-pointer"
            >
              See all >
            </p>
          </div>

          <div v-if="hints.length == 0" class="flex py-3 w-full justify-center rounded-b-lg">
            <div
              class="h-15 w-15 border-10 rounded-full border-gray-600 border-t-slate-800 animate-spinner mt-5"
            ></div>
          </div>
        </div>
      </div>
      <div>
        <button
          class="px-2 py-2 bg-radial rounded-r-lg from-red-800 to-red-700 to-95% flex items-center"
          @click="goToSearch()"
        >
          <svg width="24" viewBox="0 0 86 88" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M34 0C15.2031 0 0 15.2031 0 34C0 52.7969 15.2031 68 34 68C40.7109 68 46.9219 66.0312 52.1875 62.6875L76.75 87.25L85.25 78.75L61 54.5625C65.3594 48.8438 68 41.7578 68 34C68 15.2031 52.7969 0 34 0ZM34 8C48.3984 8 60 19.6016 60 34C60 48.3984 48.3984 60 34 60C19.6016 60 8 48.3984 8 34C8 19.6016 19.6016 8 34 8Z"
              fill="white"
            />
          </svg>
        </button>
      </div>

      <span
        class="absolute text-center text-white right-12 text-sm cursor-pointer rounded-full"
        v-if="search"
        @click="
          {
            ;(search = ''), (searchActive = false)
          }
        "
        >x</span
      >
    </div>
    <div
      class="fixed top-0 left-0 -z-1"
      :class="searchActive || category || genre || openMenu ? 'h-screen w-screen' : ''"
      @click.self="
        {
          ;(searchActive = false),
            (search = ''),
            (category = false),
            (genre = false),
            (openMenu = false)
        }
      "
    ></div>

    <div class="relative cursor-pointer" @click="goTo('/fan')">
      <div>
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          :fill="fanMovie.length ? 'red' : 'none'"
          xmlns="http://www.w3.org/2000/svg"
          class="size-9 md:size-10"
        >
          <path
            d="M16.5 4C19.0277 4 21 5.97228 21 8.5C21 10.0615 20.3066 11.5567 18.8818 13.2998C17.4459 15.0565 15.3736 16.9403 12.7793 19.2979C12.3413 19.6935 11.6659 19.6926 11.2236 19.29L10.5498 20.0303L11.2217 19.2891C8.62661 16.9359 6.55418 15.0535 5.11816 13.2979C3.69361 11.5562 3 10.0615 3 8.5C3 5.97228 4.97228 4 7.5 4C8.93712 4 10.3319 4.674 11.2383 5.73828L12 6.63281L12.7617 5.73828C13.6681 4.674 15.0629 4 16.5 4Z"
            stroke="#FF0000"
            stroke-width="2"
          />
        </svg>
      </div>
      <p
        v-if="fanMovie.length"
        class="rounded-full text-xs font-bold text-black bg-white h-4 w-4 text-center absolute bottom-1 right-0"
      >
        <span>{{ fanMovie.length }}</span>
      </p>
    </div>
  </div>
</template>
<script setup>
import { useRouter } from 'vue-router'
import { fanMovie, search, API_TOKEN, searchResults, categoryTransfer } from '@/info'
import axios from 'axios'
import { ref } from 'vue'
let category = ref(false)
let genre = ref(false)
const genreButton = [
  { src: 'horror', name: 'Horror' },
  { src: 'action', name: 'Action' },
  { src: 'thriller', name: 'Thriller' },
  { src: 'fantasy', name: 'Fantasy' },
  { src: 'sport', name: 'Sport' },
  { src: 'history', name: 'History' },
]
const categoryButton = [
  { src: 'now_playing', name: 'Now playing' },
  { src: 'top_rated', name: 'Top rated' },
  { src: 'popular', name: 'Popular' },
  { src: 'upcoming', name: 'Upcoming' },
]
let openMenu = ref(false)
let hints = ref([])
const router = useRouter()
function goTo(src) {
  search.value = ''
  router.$reloadPush(src)
}
function updateMovie(i) {
  search.value = ''
  categoryTransfer.value = i
  router.push('/')
}
let searchActive = ref(false)

async function showHint() {
  try {
    const res = await axios.get('https://api.themoviedb.org/3/search/movie', {
      headers: { Authorization: `Bearer ${API_TOKEN}` },
      params: { include_adult: false, query: search.value },
    })
    let result = res.data.results

    result.sort((a, b) => b.vote_count - a.vote_count)
    hints.value = result.slice(0, 10)
    if (hints.value.length == 0) {
      hints.value = [{ title: 'no item' }]
    }
  } catch (error) {
    hints.value = error
  }
}

function goToMovie(i) {
  router.push({ name: 'Movie', params: { id: i.id } })
  search.value = ''
}

function goToSearch() {
  router.push({ name: 'Search' })
  searchResults.value = search.value
  search.value = ''
  searchActive.value = false
}
</script>
<style>
.my-scroll::-webkit-scrollbar {
  width: 8px;
}

.my-scroll::-webkit-scrollbar-button {
  display: none;
}

.my-scroll::-webkit-scrollbar-track {
  background: #4a5058;
}

.my-scroll::-webkit-scrollbar-thumb {
  background-color: #223253;
  border-radius: 4px;
}
</style>
