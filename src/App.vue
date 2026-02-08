<script setup lang="ts">
import axios from 'axios';
import type { Anime, AnimeResponse } from './types/anime';
</script>

<script lang="ts">
  export default {
    name: 'App',
    data(): {animeData: Anime[]} {
      return {
        animeData: []
      }
    },

    methods: {
      async getAllAnimes() {
        try {
                const response = await axios.get<AnimeResponse>('https://api.jikan.moe/v4/anime')
                const animes = response.data
                this.animeData = animes.data
                console.log(animes)
                return animes
        } catch (error) {
                console.log(error)
        }
      },

      async getTopAnimes(){
        try {
                const response = await axios.get<AnimeResponse>('https://api.jikan.moe/v4/top/anime')
                const animes = response.data
                this.animeData = animes.data
                console.log(animes)
                return animes
        } catch (error) {
                console.log(error)
        }
      }
      
    }

  }
</script>

<template>
  <div class="min-h-screen bg-zinc-950 text-zinc-100 px-6 py-8">
    <div class="flex items-center justify-between mb-8">
      <h1 class="text-2xl font-bold tracking-tight">
        Anime Explorer
      </h1>

      <button
        @click="getAllAnimes"
        class="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold
               text-white transition hover:bg-indigo-500 active:scale-95"
      >
        Get All Animes
      </button>
    </div>

    <div
      class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      <div
        v-for="anime in animeData"
        :key="anime.mal_id"
        class="group relative overflow-hidden rounded-2xl bg-zinc-900
               border border-zinc-800 shadow-lg transition
               hover:-translate-y-1 hover:shadow-indigo-500/10"
      >

        <div class="relative h-56 overflow-hidden">
          <img
            :src="anime.images.jpg.image_url"
            alt=""
            class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          <div
            class="absolute top-3 right-3 rounded-full bg-black/70 px-3 py-1 text-xs font-semibold backdrop-blur"
          >
            ⭐ {{ anime.score ?? 'N/A' }}
          </div>
        </div>

        <div class="p-4 space-y-3">
          <h2 class="text-lg font-semibold leading-tight line-clamp-2">
            {{ anime.title }}
          </h2>

          <p class="text-sm text-zinc-400 line-clamp-3">
            {{ anime.synopsis }}
          </p>

          <div class="flex justify-between text-xs text-zinc-500 pt-2 border-t border-zinc-800">
            <span>📅 {{ new Date(anime.aired.from).toLocaleDateString() ?? '—' }}</span>
            <span>🏁 {{ new Date(anime.aired.to).toLocaleDateString() ?? '—' }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>

</style>
