<template>
  <n-space vertical>
    <n-input
      v-model:value="searchQuery"
      name="searchQuery"
      size="large"
      round
      placeholder="Rechercher un Pokémon"
      clearable
    />
  </n-space>
</template>

<script lang="ts" setup>
import { usePokemonStore } from "../stores/PokemonCard.store";
import { storeToRefs } from "pinia";

const pokemonStore = usePokemonStore();
const { searchQuery } = storeToRefs(pokemonStore);
</script>
