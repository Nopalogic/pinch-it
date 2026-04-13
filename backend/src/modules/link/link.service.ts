import {
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { generateShortCode } from '../../common/utils/short-code.utils';
import { PrismaService } from '../../infrastructures/database/prisma.service';
import { CreateLinkDto } from './dto/create-link.dto';
import { UpdateLinkDto } from './dto/update-link.dto';

/** Maximum attempts before giving up on generating a collision-free short code. */
const MAX_COLLISION_RETRIES = 5;

/** Length of auto-generated short codes. */
const SHORT_CODE_LENGTH = 6;

@Injectable()
export class LinkService {
  private readonly logger = new Logger(LinkService.name);

  constructor(private readonly prisma: PrismaService) {}

  /**
   * Creates a new shortened URL for the authenticated user.
   * Uses a custom alias when provided, otherwise auto-generates a collision-free code.
   */
  async create(userId: string, createLinkDto: CreateLinkDto) {
    const { originalUrl, title, shortCode } = createLinkDto;

    const slug = shortCode
      ? await this.reserveShortCode(shortCode)
      : await this.generateUniqueShortCode();

    const url = await this.prisma.link.create({
      data: {
        originalUrl,
        title,
        shortCode: slug,
        userId: userId ?? null,
      },
    });

    return url;
  }

  /**
   * Returns all URLs owned by a given user, ordered newest-first.
   */
  async findAll(userId: string) {
    return this.prisma.link.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Returns a single URL by its unique key.
   * Throws `NotFoundException` when the record does not exist.
   */
  async findOne(shortCode: string) {
    const url = await this.prisma.link.findUnique({ where: { shortCode } });
    if (!url) throw new NotFoundException('URL not found.');
    return url;
  }

  /**
   * Applies a partial update to an existing URL.
   * Validates alias availability before writing when a new alias is supplied.
   */
  async update(id: string, updateLinkDto: UpdateLinkDto) {
    // Guard: throws 404 if the record is absent before we touch anything
    await this.findOneById(id);

    if (updateLinkDto.shortCode) {
      // Exclude current record from the uniqueness check so a no-op alias
      // update on the same record does not throw a false conflict.
      await this.reserveShortCode(updateLinkDto.shortCode, id);
    }

    return this.prisma.link.update({
      where: { id },
      data: updateLinkDto,
    });
  }

  /**
   * Permanently deletes a URL record.
   * Throws `NotFoundException` when the record is absent.
   */
  async remove(id: string) {
    await this.findOneById(id);
    await this.prisma.link.delete({ where: { id } });
  }

  /**
   * Returns a single URL by its primary key.
   * Throws `NotFoundException` when the record does not exist.
   */
  async findOneById(id: string) {
    const url = await this.prisma.link.findUnique({ where: { id } });
    if (!url) throw new NotFoundException('URL not found.');
    return url;
  }

  /**
   * Looks up a short code and returns the id + original URL.
   * Uses a minimal select so the query stays lightweight on the hot-path.
   */
  async resolve(slug: string): Promise<{ id: string; originalUrl: string }> {
    const url = await this.prisma.link.findUnique({
      where: { shortCode: slug },
      select: { id: true, originalUrl: true },
    });

    if (!url) throw new NotFoundException('Short URL not found.');

    return url;
  }

  /**
   * Generates a random short code that has no collision in the database.
   * Retries up to MAX_COLLISION_RETRIES times before raising a ConflictException.
   */
  private async generateUniqueShortCode(): Promise<string> {
    for (let attempt = 0; attempt < MAX_COLLISION_RETRIES; attempt++) {
      const code = generateShortCode(SHORT_CODE_LENGTH);

      const existing = await this.prisma.link.findUnique({
        where: { shortCode: code },
        select: { id: true },
      });

      if (!existing) return code;

      this.logger.warn(
        `Short code collision on attempt ${attempt + 1}: "${code}"`,
      );
    }

    throw new ConflictException(
      'Could not generate a unique short code. Please try again.',
    );
  }

  /**
   * Checks that a custom alias is not already in use by another record.
   * Pass `excludeId` during updates so the current owner does not self-conflict.
   */
  private async reserveShortCode(
    alias: string,
    excludeId?: string,
  ): Promise<string> {
    const existing = await this.prisma.link.findUnique({
      where: { shortCode: alias },
      select: { id: true },
    });

    if (existing && existing.id !== excludeId) {
      throw new ConflictException(`The alias "${alias}" is already taken.`);
    }

    return alias;
  }
}
