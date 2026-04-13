import {
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';

export class CreateLinkDto {
  @IsUrl(
    { require_protocol: true },
    {
      message: 'originalUrl must be a valid URL with a protocol (http/https).',
    },
  )
  @IsNotEmpty()
  originalUrl!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title!: string;

  /**
   * Custom alias: 3–32 chars, alphanumeric, hyphens, underscores only.
   * Validated here AND in service to prevent collisions.
   */
  @ValidateIf((object, value) => value !== '')
  @IsOptional()
  @IsString()
  @MinLength(6)
  @MaxLength(32)
  @Matches(/^[a-zA-Z0-9_-]+$/, {
    message:
      'ShortCode may only contain letters, numbers, hyphens and underscores.',
  })
  shortCode?: string;
}
