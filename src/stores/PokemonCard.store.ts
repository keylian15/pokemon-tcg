import { defineStore } from "pinia";
import { computed, ref } from "vue";
import { APIGetCardById, getAllPokemonsCards } from "../api/PokemonCard.api";
import type { IPokemonCard } from "../Types/Pokemon.type";

export const usePokemonStore = defineStore("pokemon", () => {
  const pokemonCards = ref<IPokemonCard[]>([]);
  const detailListCard = ref<IPokemonCard[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);
  const searchQuery = ref("");

  const fetch = async () => {
    loading.value = true;
    error.value = null;
    try {
      pokemonCards.value = await getAllPokemonsCards();
    } catch (e: any) {
      console.error("Error fetching Pokemon Cards:", e);
      error.value = e.response?.data || "Failed to fetch Pokémon cards";
    } finally {
      loading.value = false;
    }
  };

  const filteredPokemons = computed(() => {
    if (!searchQuery.value) {
      return pokemonCards.value;
    }
    return pokemonCards.value.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(searchQuery.value.toLowerCase()),
    );
  });

  const getCardById = async (cardId: number) => {
    try {
      detailListCard.value.push(await APIGetCardById(cardId));
    } catch (error) {
      console.error("Erreur lors de la récupération de la carte", error);
    }
  };

  const resetDetailListCard = () => {
    detailListCard.value = [];
  };

  return {
    pokemonCards,
    detailListCard,
    filteredPokemons,
    searchQuery,
    fetch,
    getCardById,
    resetDetailListCard,
    loading,
    error,
  };
});
