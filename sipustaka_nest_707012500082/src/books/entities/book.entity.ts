import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('books')
export class Book {
  @PrimaryGeneratedColumn() id: number;
  @Column({ type: 'varchar', length: 150 }) judul: string;
  @Column({ type: 'varchar', length: 100 }) penulis: string;
  @Column({ type: 'varchar', length: 100 }) penerbit: string;
  @Column({ type: 'smallint', unsigned: true }) tahun_terbit: number;
  @Column({ type: 'int', unsigned: true, default: 0 }) stok: number;
  @Column({ type: 'varchar', length: 255, nullable: true }) cover: string | null;
  @CreateDateColumn({ name: 'created_at' }) created_at: Date;
  @UpdateDateColumn({ name: 'updated_at' }) updated_at: Date;
  cover_url?: string | null;
}
