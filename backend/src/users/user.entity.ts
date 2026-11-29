import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import type { User } from '@repeater/shared';

@Entity('User')
export class UserEntity implements User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  username: string;

  @Column()
  password: string;
}
