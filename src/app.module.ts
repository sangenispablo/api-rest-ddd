import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PokemonController } from './presentation/rest/controllers/pokemon.controller';
import { FindPokemonUseCase } from './application/use-cases/find-pokemon.usecase';
import { POKEMON_REPOSITORY } from './application/ports/pokemon.repository.token';
import { HttpPokemonRepository } from './infrastructure/http-pokemon.repository';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
  ],
  controllers: [PokemonController],
  providers: [
    FindPokemonUseCase,
    {
      provide: POKEMON_REPOSITORY,
      useClass: HttpPokemonRepository,
    },
  ],
})
export class AppModule {}
