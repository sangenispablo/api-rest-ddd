import axios, { AxiosResponse } from 'axios';

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { Pokemon } from '../domain/pokemon';
import { PokemonRepository } from '../application/ports/pokemon.repository';

@Injectable()
export class HttpPokemonRepository implements PokemonRepository {
  private readonly baseUrl: string;

  constructor(private readonly configService: ConfigService) {
    this.baseUrl =
      this.configService.get<string>('POKEMON_API_URL') ||
      'https://pokeapi.co/api/v2';
  }

  async findByName(name: string): Promise<Pokemon> {
    try {
      const response: AxiosResponse<any> = await axios.get(
        `${this.baseUrl}/pokemon/${encodeURIComponent(name)}`,
      );

      // Validación: verificar que response.data existe
      if (!response.data) {
        throw new Error('Invalid response from Pokemon API');
      }

      // Validación: verificar que name existe
      const pokemonName = response.data.name;
      if (!pokemonName || typeof pokemonName !== 'string') {
        throw new Error('Pokemon name is missing or invalid');
      }

      // Validación: verificar que types es un array
      const rawTypes = response.data.types ?? [];
      if (!Array.isArray(rawTypes)) {
        throw new Error('Pokemon types must be an array');
      }

      const types = rawTypes
        .map((entry: any) => entry?.type?.name)
        .filter(Boolean)
        .filter((type): type is string => typeof type === 'string');

      // Validación: verificar que al menos hay un tipo válido
      if (types.length === 0) {
        throw new Error('Pokemon must have at least one valid type');
      }

      return Pokemon.create(pokemonName, types);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 404)
          throw new Error('Pokemon not found');
        throw new Error('Failed to fetch pokemon');
      }
      throw error instanceof Error
        ? error
        : new Error('Failed to fetch pokemon');
    }
  }
}
