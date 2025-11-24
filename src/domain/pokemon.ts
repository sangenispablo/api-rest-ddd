import { PokemonWithoutTypesError } from './exceptions/pokemon-without-types.error';

export class Pokemon {
  private constructor(
    public readonly name: string,
    public readonly types: string[],
  ) {}

  static create(name: string, types: string[]): Pokemon {
    const normalizedTypes = [...new Set(types.map((t) => t.toLowerCase()))];

    if (!normalizedTypes.length) {
      throw new PokemonWithoutTypesError(name);
    }

    return new Pokemon(name.toLowerCase(), normalizedTypes);
  }
}
