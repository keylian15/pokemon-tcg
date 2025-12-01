import { defineStore } from "pinia";
import { ref } from "vue";
import type { IPokemonCard } from "../Types/Pokemon.type";
import type { IDeck } from "../Types/Deck.type";
import {
  APIDeleteDeck,
  APICreateDeck,
  APIGetAllDecks,
  APIGetDeckById,
} from "../api/Deck.api";

export const useDeckStore = defineStore("deck", () => {
  const deck = ref<IPokemonCard[]>([]);
  const currentDeck = ref<IDeck | null>(null);
  const decks = ref<IDeck[]>([]);
  const error = ref<string | null>(null);
  const success = ref<string | null>(null);

  const addToDeck = (pokemon: IPokemonCard) => {
    if (
      deck.value.length < 5 &&
      !deck.value.some((card) => card.id === pokemon.id)
    ) {
      deck.value.push(pokemon);
    }
  };

  const removeFromDeck = (pokemon: IPokemonCard) => {
    deck.value = deck.value.filter((card) => card.id !== pokemon.id);
  };

  const toggleDeck = (pokemon: IPokemonCard) => {
    const existsInDeck = deck.value.some((card) => card.id === pokemon.id);
    if (existsInDeck) {
      removeFromDeck(pokemon);
    } else {
      addToDeck(pokemon);
    }
  };

  const create = async (deckData: IDeck) => {
    error.value = null;
    success.value = null;

    try {
      const response = await APICreateDeck({
        name: deckData.name,
        cards: deckData.cards,
        id: 0,
        ownerId: 0,
      });
      success.value = response;
    } catch (e: any) {
      console.error("Error creating deck:", e);
      error.value = e.response?.data || "An unexpected error occurred.";
    }
  };

  const getDeck = async (deckId: number) => {
    error.value = null;
    success.value = null;

    try {
      currentDeck.value = await APIGetDeckById(deckId);
    } catch (e: any) {
      console.error("Error creating deck:", e);
      error.value = e.response?.data || "An unexpected error occurred.";
    }
  };

  const getDecks = async () => {
    error.value = null;
    success.value = null;

    try {
      decks.value = await APIGetAllDecks();
    } catch (e: any) {
      console.error("Error creating deck:", e);
      error.value = e.response?.data || "An unexpected error occurred.";
    }
  };

  const getDecksByOwner = async (ownerId: number) => {
    error.value = null;
    success.value = null;

    try {
      const allDecks = await APIGetAllDecks();

      decks.value = allDecks.filter((deck) => deck.ownerId === ownerId);
    } catch (e: any) {
      console.error("Error fetching decks:", e);
      error.value = e.response?.data || "An unexpected error occurred.";
    }
  };

  const deleteDeck = async (deckId: number) => {
    error.value = null;
    success.value = null;

    try {
      await APIDeleteDeck(deckId);
      decks.value = decks.value.filter((deck) => deck.id !== deckId);
    } catch (e: any) {
      console.error("Error creating deck:", e);
      error.value = e.response?.data || "An unexpected error occurred.";
    }
  };

  return {
    create,
    toggleDeck,
    getDecks,
    deleteDeck,
    getDeck,
    getDecksByOwner,
    currentDeck,
    deck,
    decks,
    error,
    success,
  };
});
