import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class FindPokemonParamsDto {
  @IsNotEmpty()
  @IsString()
  @Matches(/^[a-zA-Z0-9-]+$/, {
    message: 'Name must contain only letters, numbers and hyphens',
  })
  name: string;
}
