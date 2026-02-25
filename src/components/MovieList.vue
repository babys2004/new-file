<template>
  <div>
    <div v-if="Object.keys(sortMovie).length">
      <Swiper
        :modules="[Navigation, Autoplay]"
        :breakpoints="{
          410: { slidesPerView: 2, spaceBetween: 15 },
          768: { slidesPerView: 3, spaceBetween: 40 },
          1024: { slidesPerView: 4, spaceBetween: 40 },
          1440: { slidesPerView: 5, spaceBetween: 70 },
        }"
        :loop="true"
        :autoplay="{ delay: 3000, disableOnInteraction: false }"
        class="mySwiper"
      >
        <SwiperSlide v-for="(value, index) in sortMovie['results']" :key="index">
          <div class="hover:scale-95 transition-all duration-300">
            <div class="h-50 md:h-70 w-full relative border group" @click="GoToMovie(value.id)">
              <div
                class="hidden group-hover:block bg-black w-full h-full absolute text-white opacity-30"
              ></div>
              <img
                :src="
                  value.poster_path
                    ? 'https://image.tmdb.org/t/p/w500' + value.poster_path
                    : './src/image/no_image.jpg'
                "
                :class="value.poster_path ? 'object-cover h-full w-full' : ' h-full'"
              />
            </div>
            <div class="absolute top-1 w-full flex justify-between px-2 items-center">
              <div>
                <div class="flex items-center bg-stone-800 text-white px-2 opacity-90">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 270 270"
                    fill="#FFCC00"
                    xmlns="http://www.w3.org/2000/svg"
                    class="size-4 md:size-7"
                  >
                    <path
                      d="M164.415 83.4199C167.401 89.8938 173.536 94.351 180.616 95.1904L244.428 102.757L197.25 146.386C192.016 151.226 189.672 158.439 191.062 165.432L203.585 228.459L147.513 197.072L146.926 196.756C141.016 193.695 133.984 193.695 128.074 196.756L127.487 197.072L71.4141 228.459L83.9385 165.432C85.3279 158.439 82.9842 151.226 77.75 146.386L30.5713 102.757L94.3838 95.1904C101.464 94.351 107.599 89.8938 110.585 83.4199L137.5 25.0693L164.415 83.4199Z"
                      stroke="#FFCC00"
                      stroke-width="21"
                    />
                  </svg>
                  <p class="md:text-lg ml-1">{{ Math.round(value.vote_average * 10) / 10 }}</p>
                </div>
              </div>
              <div>
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  @click.stop="toggleFavorite(value.id)"
                  :fill="fanMovie.includes(value.id) ? '#ff0000' : 'none'"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16.5 4C19.0277 4 21 5.97228 21 8.5C21 10.0615 20.3066 11.5567 18.8818 13.2998C17.4459 15.0565 15.3736 16.9403 12.7793 19.2979C12.3413 19.6935 11.6659 19.6926 11.2236 19.29L10.5498 20.0303L11.2217 19.2891C8.62661 16.9359 6.55418 15.0535 5.11816 13.2979C3.69361 11.5562 3 10.0615 3 8.5C3 5.97228 4.97228 4 7.5 4C8.93712 4 10.3319 4.674 11.2383 5.73828L12 6.63281L12.7617 5.73828C13.6681 4.674 15.0629 4 16.5 4Z"
                    stroke="#FF0000"
                    stroke-width="2"
                  />
                </svg>
              </div>
            </div>

            <div class="flex justify-between text-[12px] md:text-base">
              <div class="flex items-center text-white rounded-br-xl pr-1">
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="h-4 mx-1"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                    />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                    />
                  </svg>
                </div>
                <p>{{ Math.round(value.popularity * 1000) }}</p>
              </div>
              <div class="flex items-center text-white pr-1 rounded-bl-xl">
                <div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke-width="1.5"
                    stroke="currentColor"
                    class="h-4 mx-1"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z"
                    />
                  </svg>
                </div>
                <p>{{ value.release_date }}</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
    <div v-else class="h-full w-full flex justify-center items-center">
      <div
        class="w-30 h-30 border-15 rounded-full border-gray-600 border-t-white animate-spinner"
      ></div>
    </div>
  </div>
</template>
<script setup>
import { fanMovie, toggleFavorite, API_TOKEN } from '@/info'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Navigation } from 'swiper/modules'
import { useRouter } from 'vue-router'
import axios from 'axios'
const router = useRouter()
import 'swiper/css'
import { onMounted, ref } from 'vue'
let sortMovie = ref([])

function GoToMovie(i) {
  router.push({ name: 'Movie', params: { id: i } })
}

const props = defineProps({
  genre: Number,
})

onMounted(() => {
  document.querySelectorAll('svg').forEach((item) => {
    item.addEventListener('click', () => {
      toggleFavorite(item)
    })
  })
})

async function getMovieList() {
  try {
    const res = await axios.get(
      `https://api.themoviedb.org/3/discover/movie?with_genres=${props['genre']}`,
      {
        headers: {
          Authorization: `Bearer ${API_TOKEN}`,
        },
      },
    )
    sortMovie.value = res.data
  } catch (error) {
    console.log(error)
  }
}
getMovieList()
</script>

<style scoped>
.mySwiper {
  max-width: 1400px;
  padding: 0 40px;
}
</style>
