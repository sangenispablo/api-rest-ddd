import {
  Controller,
  Get,
  Param,
  HttpException,
  HttpStatus,
} from '@nestjs/common';

import { PokemonResponseDto } from './pokemon-response.dto';
import { FindPokemonUseCase } from '../../application/use-cases/find-pokemon.usecase';
import { FindPokemonParamsDto } from './find-pokemon-params.dto';
import { PokemonNotFoundError } from '../../domain/exceptions/pokemon-not-found.error';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly findPokemonUseCase: FindPokemonUseCase) {}

  @Get(':name')
  async findByName(
    @Param() params: FindPokemonParamsDto,
  ): Promise<PokemonResponseDto> {
    try {
      const pokemon = await this.findPokemonUseCase.execute(params.name);
      return {
        name: pokemon.name,
        types: pokemon.types,
      };
    } catch (error) {
      if (error instanceof PokemonNotFoundError) {
        throw new HttpException(error.message, HttpStatus.NOT_FOUND);
      }
      const message = error instanceof Error ? error.message : 'Unknown error';
      throw new HttpException(message, HttpStatus.BAD_REQUEST);
    }
  }
}
