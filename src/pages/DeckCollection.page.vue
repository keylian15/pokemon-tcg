<template>
  <div class="container">
    <h1>Ma collection de decks</h1>
  </div>

  <n-table :bordered="false" :single-line="false">
    <thead>
      <tr>
        <th>ID</th>
        <th>Nom du deck</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="deck in decks" :key="deck.id">
        <td>{{ deck.id }}</td>
        <td>{{ deck.name }}</td>
        <td>
          <!-- <n-button type="info" @click="openDeckDetails(deck.cards)" disabled
            >Détails</n-button
          > -->
          <!-- Le bouton est disabled car la fonction fait crash l'application. -->
          <n-button type="info" disabled>Details</n-button>
          <n-button type="error" @click="deleteDeck(deck.id)">
            Supprimer
          </n-button>
        </td>
      </tr>
    </tbody>
  </n-table>

  <n-gi
    v-if="detailListCard.length"
    v-for="pokemonCard in detailListCard"
    :key="pokemonCard.id"
  >
    <p>{{ pokemonCard.name }}</p>
    <PokemonCard :pokemonCard="pokemonCard" />
  </n-gi>
  <p v-else>Aucune carte à afficher</p>
</template>

<script lang="ts" setup>
import { onMounted, ref } from "vue";
import { storeToRefs } from "pinia";
import { useDeckStore } from "../stores/Deck.store";
import { usePokemonStore } from "../stores/PokemonCard.store";
import PokemonCard from "../components/PokemonCard.component.vue";

const deckStore = useDeckStore();
const { decks } = storeToRefs(deckStore);
const pokemonStore = usePokemonStore();
const { detailListCard } = storeToRefs(pokemonStore);

onMounted(() => {
  const storageOwnerId = localStorage.getItem("userId")
    ? parseInt(localStorage.getItem("userId")!)
    : 0;

  deckStore.getDecksByOwner(storageOwnerId);
});

const deleteDeck = (deckId: number) => {
  deckStore.deleteDeck(deckId);
};

// const openDeckDetails = async (cards: { id: number }[]) => {
//   pokemonStore.resetDetailListCard();
//   console.log("Cartes à récupérer:", cards);
//   const cardPromises = cards.map(async (card) => {
//     const cardId = card.id;
//     if (typeof cardId === "number") {
//       await pokemonStore.getCardById(cardId);
//       console.log(`Carte ${cardId} récupérée`);
//     }
//   });
//   await Promise.all(cardPromises);
//   console.log("Cartes récupérées:", detailListCard.value);
// };
</script>

<style scoped></style>
