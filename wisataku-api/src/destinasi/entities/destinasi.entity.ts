import { ObjectType, Field, Int, Float } from '@nestjs/graphql';

import { Ulasan } from '../../ulasan/entities/ulasan.entity.js';
import { Fasilitas } from '../../fasilitas/entities/fasilitas.entity.js';

@ObjectType()
export class Destinasi {
  @Field(() => Int)
  id: number;

  @Field()
  nama: string;

  @Field()
  kategori: string;

  @Field(() => Float)
  hargaTiket: number;

  @Field(() => Float)
  ratingRata: number;

  @Field(() => [Ulasan], { nullable: true })
  ulasan?: Ulasan[];

  @Field(() => [Fasilitas], { nullable: true })
  fasilitas?: Fasilitas[];
}