import axios from "axios";
import type { IDeck } from "../Types/Deck.type";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const APIGetAllDecks = async (): Promise<IDeck[]> => {
  const response = await api.get<IDeck[]>("/decks");
  return response.data;
};

export const APIGetDeckById = async (id: number): Promise<IDeck> => {
  const response = await api.get<IDeck>(`/decks/${id}`);
  return response.data;
};

export const APICreateDeck = async (deck: IDeck): Promise<string> => {
  const token = localStorage.getItem("Token");

  const response = await api.post<string>(
    "/decks",
    {
      name: deck.name,
      cards: deck.cards,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  return response.data;
};

export const updateDeck = async (id: number, deck: IDeck): Promise<IDeck> => {
  const response = await api.put<IDeck>(`/decks/${id}`, {
    name: deck.name,
    cards: deck.cards,
  });
  return response.data;
};

export const APIDeleteDeck = async (id: number): Promise<void> => {
  const token = localStorage.getItem("Token");

  const response = await api.delete(`/decks/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
