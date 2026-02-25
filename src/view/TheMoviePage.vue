<template>
  <div v-if="loading" class="h-screen w-full flex justify-center items-center z-50 bg-slate-800">
    <div
      class="w-20 h-20 border-8 rounded-full border-gray-600 border-t-white animate-spinner"
    ></div>
  </div>

  <div v-else class="p-4 xl:p-20">
    <div class="h-full w-full grid grid-cols-1 md:grid-cols-2 text-white">
      <div class="flex justify-center pb-4">
        <img
          :src="
            movieInfo
              ? 'https://image.tmdb.org/t/p/w500' + movieInfo['poster_path']
              : '/src/image/no_image.jpg'
          "
          alt=""
          class="h-140 max-w-xs md:max-w-sm lg:max-w-md object-cover rounded-xl shadow-lg"
        />
      </div>

      <div class="w-full md:pl-5 xl:p-5 relative">
        <p class="text-2xl md:text-3xl font-bold">
          {{ movieInfo['title'] || null }}
          <span>({{ movieInfo['release_date'].slice(0, 4) }})</span>
          <button
            @click="toggleFavorite(movieInfo.id)"
            class="my-2 px-3 py-2 font-bold bg-red-700 rounded-full text-xs -translate-y-1 ml-3 active:opacity-50 hover:opacity-80"
          >
            <span v-if="fanMovie.includes(movieInfo['id'])">Remove from favourite</span>
            <span v-else>Add to Favourite </span>
          </button>
        </p>

        <div class="flex md:grid grid-cols-2 gap-y-2 items-center text-base md:text-xl my-3">
          <div class="flex gap-x-1 items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-4"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z"
              />
            </svg>
            <span> {{ movieInfo['release_date'] }} </span>
          </div>
          <div
            class="flex mx-2 items-center border-r-2 md:border-r-0 xl:border-r-2 border-l-2 px-2"
          >
            <img
              :src="`https://flagsapi.com/${movieInfo['production_countries'][0]?.['iso_3166_1']}/flat/32.png`"
              alt=""
            />
            <span class="mx-2 text-lg lg:text-xl">
              {{ movieInfo['production_countries'][0]?.['name'] }}
            </span>
          </div>
          <div class="flex gap-x-1 items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-4"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
              />
            </svg>

            <span>
              {{ Math.round(movieInfo['runtime'] / 60) }}h{{ movieInfo['runtime'] % 60 }}min</span
            >
          </div>
          <div class="flex items-center border-l-2 ml-2 pl-2">
            <svg
              width="16"
              height="16"
              viewBox="0 0 300 300"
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
            <span class="ml-1 text-base md:text-xl"
              >{{ Math.round(movieInfo['vote_average'] * 10) / 10 }} / 10 ({{
                movieInfo['vote_count']
              }})
            </span>
          </div>
        </div>

        <div
          class="mt-4 mb-6 text-sm md:text-lg flex xl:flex md:grid grid-cols-2 gap-2 flex-wrap items-center"
        >
          <button
            v-for="(value, index) in movieInfo['genres']"
            :key="index"
            class="mx-1 px-3 py-1 rounded-md bg-gradient-to-b from-stone-800 to-black"
            @click="updateMovie(value['name'].toLowerCase())"
          >
            {{ value['name'] }}
          </button>
        </div>
        <div>
          <p class="text-xl font-bold my-3">Overview</p>
          <p class="text-sm md:text-lg leading-relaxed">
            {{ movieInfo['overview'] }}
          </p>
        </div>

        <div class="absolute w-full bottom-0 mb-10 left-0 h-20 hidden xl:block">
          <div class="flex justify-around">
            <div
              class="flex flex-col items-center"
              v-for="value in movieInfo['production_companies']"
              :key="value.id"
            >
              <img
                :src="
                  value['logo_path']
                    ? 'https://image.tmdb.org/t/p/w500' + value['logo_path']
                    : '/src/image/no_image.jpg'
                "
                :alt="value['name']"
                class="h-25 w-25 object-contain rounded-xl"
              />
              <p class="text-sm text-white">{{ value['name'] }}</p>
            </div>
          </div>
        </div>
      </div>
      <div class="w-full md:col-span-2 xl:hidden">
        <div class="flex justify-around">
          <div
            class="flex flex-col items-cente my-10"
            v-for="value in movieInfo['production_companies']"
            :key="value.id"
          >
            <img
              :src="
                value['logo_path']
                  ? 'https://image.tmdb.org/t/p/w500' + value['logo_path']
                  : '/src/image/no_image.jpg'
              "
              :alt="value['name']"
              class="h-20 w-20 object-contain rounded-xl"
            />
            <p class="text-xs md:text-base text-white pt-3">{{ value['name'] }}</p>
          </div>
        </div>
      </div>
      <div class="col-span-1 md:col-span-2 w-full mt-10">
        <div class="bg-slate-900 p-3 rounded-lg">
          <Swiper
            :modules="[Navigation, Autoplay, Pagination, FreeMode, Mousewheel]"
            :slides-per-view="2"
            :space-between="10"
            :loop="true"
            :autoplay="{
              delay: 2500,
              disableOnInteraction: false,
            }"
            :free-mode="true"
            :mousewheel="{ forceToAxis: true, sensitivity: 1 }"
            class="mySwiper"
            :breakpoints="{
              640: { slidesPerView: 3, spaceBetween: 15 },
              1024: { slidesPerView: 5, spaceBetween: 20 },
            }"
            :navigation="{ clickable: true }"
          >
            <SwiperSlide v-for="(value, index) in Casts['cast']" :key="index">
              <div class="py-5 flex flex-col items-center text-center">
                <img
                  :src="
                    value['profile_path']
                      ? 'https://image.tmdb.org/t/p/w185' + value['profile_path']
                      : '/src/image/no_profile.jpg'
                  "
                  class="w-20 h-45 md:w-32 border rounded-full object-cover object-top"
                />
                <div class="mt-2">
                  <p class="text-sm md:text-base font-semibold">{{ value['name'] }}</p>
                  <p class="text-xs md:text-sm text-gray-400">{{ value['character'] }}</p>
                </div>
              </div>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>

      <div class="col-span-1 md:col-span-2 w-full mt-10 flex justify-center">
        <div class="relative w-full max-w-4xl aspect-video">
          <iframe
            v-if="trailer?.key"
            :src="`https://www.youtube.com/embed/${trailer.key}`"
            class="w-full h-full rounded-lg"
            frameborder="0"
            allowfullscreen
          ></iframe>
        </div>
      </div>
      <p class="mt-10 ml-10 text-lg lg:text-2xl">Similer</p>
      <div class="col-span-1 md:col-span-2 w-full mt-10">
        <div
          class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-10 p-10"
        >
          <div
            v-for="(value, index) in recomended"
            :key="index"
            class="w-50 transition-all duration-300 group hover:scale-95"
            @click="goToMovie(value.id)"
            v-show="value['poster_path']"
          >
            <div class="h-70 border relative group">
              <img
                :src="'https://image.tmdb.org/t/p/w500' + value.poster_path"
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
                  <svg
                    width="40"
                    height="40"
                    viewBox="-50 0 800 800"
                    xmlns="http://www.w3.org/2000/svg"
                  >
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
      </div>
    </div>
  </div>
</template>

<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Navigation, Pagination, FreeMode, Mousewheel } from 'swiper/modules'
import { API_TOKEN, loading, fanMovie, toggleFavorite, categoryTransfer } from '@/info'
import { useRoute, useRouter } from 'vue-router'
import { watch } from 'vue'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/mousewheel'
import 'swiper/css/free-mode'
import { ref } from 'vue'
import axios from 'axios'
let movieInfo = ref([])
let Casts = ref([])
let trailer = ref('')
let recomended = ref([])
const route = useRoute()
const router = useRouter()
const id = route.params.id
async function getMovie(id) {
  loading.value = true
  try {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}`, {
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
      },
    })
    movieInfo.value = res.data
  } catch (error) {
    console.log(error)
    movieInfo.value = error
  } finally {
    loading.value = false
  }
}

async function getSimilarMovie(id) {
  try {
    const res = await axios.get(
      `https://api.themoviedb.org/3/movie/${id}/similar??language=en-US&page=1`,
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
        },
      },
    )
    recomended.value = res.data['results']
  } catch (error) {
    console.log(error)
    recomended.value = error
  }
}
function goToMovie(i) {
  router.push({ name: 'Movie', params: { id: i } })
}

async function getCasts(id) {
  try {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}/credits`, {
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
      },
    })
    Casts.value = res.data
  } catch (error) {
    console.log(error)
  }
}
async function getTrailer(id) {
  try {
    const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, {
      headers: { Authorization: `Bearer ${API_TOKEN}` },
    })
    const trailers = res.data.results.filter((v) => v.type === 'Trailer' && v.site === 'YouTube')
    trailer.value = trailers.length > 0 ? trailers[0] : null
  } catch (error) {
    console.log(error)
  }
}

function updateMovie(i) {
  categoryTransfer.value = i
  router.push('/')
}
watch(
  () => route.params.id,
  (newId) => {
    getMovie(newId)
    getCasts(newId)
    getTrailer(newId)
    getSimilarMovie(newId)
  },
)

getCasts(id)
getMovie(id)
getTrailer(id)
getSimilarMovie(id)
</script>
