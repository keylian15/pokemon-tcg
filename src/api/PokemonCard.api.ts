import axios from "axios";
import type { IPokemonCard } from "../Types/Pokemon.type";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getAllPokemonsCards = async (): Promise<IPokemonCard[]> => {
  const response = await api.get<IPokemonCard[]>("/pokemons-cards");
  return response.data;
};

export const APIGetCardById = async (cardId: number): Promise<IPokemonCard> => {
  const response = await api.get(`/pokemons-cards/${cardId}`);
  return response.data;
};
