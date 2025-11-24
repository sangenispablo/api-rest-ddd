export class PokemonNotFoundError extends Error {
  constructor(name?: string) {
    super(name ? `Pokemon '${name}' not found` : 'Pokemon not found');
    this.name = 'PokemonNotFoundError';
  }
}
