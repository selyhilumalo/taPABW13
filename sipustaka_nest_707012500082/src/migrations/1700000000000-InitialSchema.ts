import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialSchema1700000000000 implements MigrationInterface {
  name = 'InitialSchema1700000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE TABLE users (id INT UNSIGNED NOT NULL AUTO_INCREMENT, name VARCHAR(100) NOT NULL, email VARCHAR(150) NOT NULL, password VARCHAR(255) NOT NULL, created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), UNIQUE INDEX IDX_users_email (email), PRIMARY KEY (id)) ENGINE=InnoDB`);
    await queryRunner.query(`CREATE TABLE books (id INT UNSIGNED NOT NULL AUTO_INCREMENT, judul VARCHAR(150) NOT NULL, penulis VARCHAR(100) NOT NULL, penerbit VARCHAR(100) NOT NULL, tahun_terbit SMALLINT UNSIGNED NOT NULL, stok INT UNSIGNED NOT NULL DEFAULT 0, cover VARCHAR(255) NULL, created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (id)) ENGINE=InnoDB`);
    await queryRunner.query(`CREATE TABLE loans (id INT UNSIGNED NOT NULL AUTO_INCREMENT, book_id INT UNSIGNED NOT NULL, user_id INT UNSIGNED NOT NULL, tanggal_pinjam DATE NOT NULL, tanggal_kembali DATE NULL, status ENUM('Dipinjam','Dikembalikan') NOT NULL DEFAULT 'Dipinjam', created_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), updated_at DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), PRIMARY KEY (id), CONSTRAINT FK_loans_book FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE RESTRICT ON UPDATE NO ACTION, CONSTRAINT FK_loans_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT ON UPDATE NO ACTION) ENGINE=InnoDB`);
    await queryRunner.query(`CREATE TABLE revoked_tokens (id INT UNSIGNED NOT NULL AUTO_INCREMENT, jti VARCHAR(255) NOT NULL, expires_at DATETIME NOT NULL, UNIQUE INDEX IDX_revoked_tokens_jti (jti), PRIMARY KEY (id)) ENGINE=InnoDB`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE revoked_tokens`);
    await queryRunner.query(`DROP TABLE loans`);
    await queryRunner.query(`DROP TABLE books`);
    await queryRunner.query(`DROP TABLE users`);
  }
}
