<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { usePokemonStore } from "../stores/PokemonCard.store";
import { storeToRefs } from "pinia";
import PokemonCard from "../components/PokemonCard.component.vue";
import SearchBarComponent from "../components/SearchBar.component.vue";
import DeckComponent from "../components/Deck.component.vue";

const pokemonStore = usePokemonStore();
const { filteredPokemons, loading, error } = storeToRefs(pokemonStore);

onMounted(async () => {
  await pokemonStore.fetch();
});
</script>

<template>
  <n-spin v-if="loading" size="large" description="Chargement des cartes..." />
  <DeckComponent />
  <SearchBarComponent />
  <n-alert v-if="error" type="error" closable>
    {{ error }}
  </n-alert>
  <n-grid v-else cols="5" x-gap="6" y-gap="6">
    <n-gi v-for="pokemonCard in filteredPokemons" :key="pokemonCard.id">
      <PokemonCard :pokemonCard="pokemonCard" />
    </n-gi>
  </n-grid>
</template>

<style scoped></style>
