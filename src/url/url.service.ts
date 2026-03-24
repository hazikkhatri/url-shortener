import { BadRequestException, Injectable, NotFoundException, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Url } from './url.entity';
import { ShortenURLDto } from './dtos/url.dto';
import { isURL } from 'class-validator';
import { nanoid } from 'nanoid';

@Injectable()
export class UrlService {
    constructor(
        @InjectRepository(Url)
        private repo: Repository<Url>,
    ) { }

    async ShortenUrl(url: ShortenURLDto) {
        const { longUrl } = url

        if (!isURL(longUrl)) {
            throw new BadRequestException('string must be a Valid URL');
        }

        const urlCode = nanoid(10);
        const baseURL = 'http://localhost:3000';

        try {
            let url = await this.repo.findOneBy({ longUrl });
            if (url) return url.shortUrl;

            const shortUrl = `${baseURL}/${urlCode}`

            url = this.repo.create({
                urlCode,
                longUrl,
                shortUrl,
            });

            this.repo.save(url);
            return url.shortUrl;
        } catch (error) {
            console.log(error);
            throw new UnprocessableEntityException('server error');
        }
    }

    async redirect(urlCode: string): Promise<Url> {
        const url = await this.repo.findOneBy({ urlCode });
        if (!url) throw new NotFoundException('Resource Not Found');
        return url;
    }
}
