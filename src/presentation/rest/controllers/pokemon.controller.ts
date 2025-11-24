import { Controller, Get, Param } from '@nestjs/common';

import { PokemonResponseDto } from '../dtos/pokemon-response.dto';
import { FindPokemonUseCase } from '../../../application/use-cases/find-pokemon.usecase';
import { FindPokemonParamsDto } from '../dtos/find-pokemon-params.dto';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly findPokemonUseCase: FindPokemonUseCase) {}

  @Get(':name')
  async findByName(
    @Param() params: FindPokemonParamsDto,
  ): Promise<PokemonResponseDto> {
    const pokemon = await this.findPokemonUseCase.execute(params.name);
    return {
      name: pokemon.name,
      types: pokemon.types,
    };
  }
}
