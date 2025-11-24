export class PokemonWithoutTypesError extends Error {
  constructor(name?: string) {
    super(name ? `Pokemon '${name}' has no types` : 'Pokemon has no types');
    this.name = 'PokemonWithoutTypesError';
  }
}
