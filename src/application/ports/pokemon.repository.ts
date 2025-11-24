import { Pokemon } from '../../domain/pokemon';

export interface PokemonRepository {
  findByName(name: string): Promise<Pokemon>;
}
