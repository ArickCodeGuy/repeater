import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsInt, Min } from 'class-validator';
import { parseIdList } from '../../utils/parse-id-list';

export const DECK_LIST_MAX_IDS = 500;

/** Query of `GET /api/v1/deck/list?ids=1,2,3` */
export class DeckListQueryDto {
  @ApiProperty({
    type: String,
    example: '1,2,3',
    description: `Comma separated deck ids, up to ${DECK_LIST_MAX_IDS}`,
  })
  @Transform(({ value }) => parseIdList(value))
  @IsArray()
  @ArrayMaxSize(DECK_LIST_MAX_IDS)
  @IsInt({ each: true, message: 'ids must be a comma separated list of integers' })
  @Min(1, { each: true })
  ids: number[];
}
