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
      const message = error instanceof Error ? error.message : 'Unknown error';
      const status = message.includes('not found')
        ? HttpStatus.NOT_FOUND
        : HttpStatus.BAD_REQUEST;
      throw new HttpException(message, status);
    }
  }
}
