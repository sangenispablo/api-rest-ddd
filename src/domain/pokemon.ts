export class Pokemon {
  private constructor(
    public readonly name: string,
    public readonly types: string[],
  ) {}

  static create(name: string, types: string[]): Pokemon {
    if (!name?.trim()) {
      throw new Error('Pokemon name cannot be empty');
    }

    const normalizedTypes = [...new Set(types.map((t) => t.toLowerCase()))];

    if (!normalizedTypes.length) {
      throw new Error('Pokemon must have at least one type');
    }

    return new Pokemon(name.toLowerCase(), normalizedTypes);
  }
}
