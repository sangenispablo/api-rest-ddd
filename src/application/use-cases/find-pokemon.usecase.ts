import { Inject } from '@nestjs/common';

import { Pokemon } from '../../domain/pokemon';
import type { PokemonRepository } from '../ports/pokemon.repository';
import { POKEMON_REPOSITORY } from '../ports/pokemon.repository.token';

export class FindPokemonUseCase {
  constructor(
    @Inject(POKEMON_REPOSITORY)
    private readonly pokemonRepository: PokemonRepository,
  ) {}

  async execute(rawName: string): Promise<Pokemon> {
    if (!rawName?.trim()) throw new Error('Name is required');
    const name = rawName.toLowerCase();
    return await this.pokemonRepository.findByName(name);
  }
}
