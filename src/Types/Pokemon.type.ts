import type { IAttack } from "./Attack.type";
import type { IPokemonType } from "./Type.type";

export interface IPokemonCard {
  id: number;
  name: string;
  typeId: number;
  type: IPokemonType;
  imageUrl: string;
  lifePoints: number;
  weakness?: number | null;
  pokedexId: number;
  attack: IAttack;
  size: number;
  weight: number;
}
