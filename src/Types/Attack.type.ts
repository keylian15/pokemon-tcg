import type { IPokemonType } from "./Type.type";

export interface IAttack {
  id: number;
  name: string;
  damages: number;
  type: IPokemonType;
}
