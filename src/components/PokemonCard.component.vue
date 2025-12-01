<template>
  <n-card
    class="pokemon-card"
    :bordered="false"
    @click="toggleDeck(pokemonCard)"
  >
    <div class="image-container">
      <img
        :src="pokemonCard.imageUrl"
        :alt="pokemonCard.name"
        class="pokemon-image"
      />
    </div>
    <div class="info">
      <h3 class="name">{{ pokemonCard.name }}</h3>
      <div class="stats">
        <span class="hp">PV {{ pokemonCard.lifePoints }}</span>
        <n-tag
          class="type"
          :color="{
            color: getTypeColor(pokemonCard.type.name),
            textColor: 'black',
          }"
          >{{ pokemonCard.type.name }}</n-tag
        >
      </div>
      <p class="size-weight">
        Taille: {{ pokemonCard.size }}m | Poids: {{ pokemonCard.weight }}kg
      </p>
      <n-divider />
      <div class="attack">
        <span>{{ pokemonCard.attack.name }}</span>

        <span class="damage">{{ pokemonCard.attack.damages }} PV</span>
      </div>
    </div>
  </n-card>
</template>

<script lang="ts" setup>
import { useDeckStore } from "../stores/Deck.store";
import type { IPokemonCard } from "../Types/Pokemon.type";
const deckStore = useDeckStore();
const toggleDeck = deckStore.toggleDeck;

defineProps<{ pokemonCard: IPokemonCard }>();

const getTypeColor = (type: string = "") => {
  const colors: Record<string, string> = {
    FIRE: "#FF9C54",
    WATER: "#4A90E2",
    GRASS: "#8BC34A",
    BUG: "#CDDC39",
    NORMAL: "#9E9E9E",
    POISON: "#9C27B0",
    ELECTRIC: "#FFD54F",
    GROUND: "#795548",
  };
  return colors[type.toUpperCase()] ?? "#9E9E9E";
};
</script>

<style scoped>
.pokemon-card {
  width: 250px;
  text-align: center;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  background: white;
  transition: transform 0.2s ease-in-out;
}

.pokemon-card:hover {
  transform: scale(1.025);
}

.image-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 140px;
}

.pokemon-image {
  width: 100px;
  height: auto;
}

.name {
  font-size: 1.2rem;
  font-weight: bold;
  margin-top: 8px;
}

.stats {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.hp {
  font-weight: bold;
  color: white;
  background-color: red;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.9rem;
}

.type {
  font-weight: bold;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.9rem;
}

.type {
  font-weight: bold;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.9rem;
}

.size-weight {
  font-size: 0.9rem;
  color: gray;
  margin-top: 8px;
}

.attack {
  display: flex;
  justify-content: space-between;
  font-size: 1rem;
  font-weight: bold;
  background: #f8f8f8;
  padding: 6px;
  border-radius: 8px;
  margin-top: 10px;
}

.damage {
  color: red;
  font-weight: bold;
}
</style>
