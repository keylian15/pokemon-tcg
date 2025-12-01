<template>
  <div class="text-center">
    <h1 class="text">Deck (5 cartes )</h1>
  </div>
  <n-alert v-if="error" type="error" closable>
    {{ error }}
  </n-alert>
  <n-alert v-if="success" type="success" closable>
    {{ success }}
  </n-alert>
  <div class="horizontal-container">
    <n-input
      v-model:value="nameDeck"
      name="nameDeck"
      size="large"
      round
      placeholder="Sauvegarder votre deck"
      clearable
    />
    <n-button
      strong
      secondary
      round
      type="success"
      @click="createDeckComponent"
    >
      Sauvegarder
    </n-button>
  </div>

  <n-grid v-if="deck.length" cols="5" x-gap="6" y-gap="6">
    <n-gi v-for="pokemonCard in deck" :key="pokemonCard.id">
      <PokemonCard :pokemonCard="pokemonCard" />
    </n-gi>
  </n-grid>
</template>

<script lang="ts" setup>
import { useDeckStore } from "../stores/Deck.store";
import { storeToRefs } from "pinia";
import PokemonCard from "../components/PokemonCard.component.vue";
import { ref } from "vue";

const deckStore = useDeckStore();
const { deck, error, success } = storeToRefs(deckStore);
const create = deckStore.create;
const nameDeck = ref("");

const createDeckComponent = async () => {
  const storageOwnerId = localStorage.getItem("userId");

  if (!storageOwnerId) {
    return;
  }
  const storageOwnerIdNumber = parseInt(storageOwnerId);

  const cardIds = deck.value.map((card) => card.id);

  await create({
    id: Date.now(),
    name: nameDeck.value,
    cards: cardIds,
    ownerId: storageOwnerIdNumber,
  });
};
</script>

<style scoped>
.horizontal-container {
  display: flex;
  gap: 12px;
  align-items: center;
}
</style>
