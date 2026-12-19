import 'dotenv/config';
import * as bcrypt from 'bcrypt';
import { AppDataSource } from '../data-source.js';
import { User } from '../users/entities/user.entity.js';
import { Book } from '../books/entities/book.entity.js';
async function main() {
    await AppDataSource.initialize();
    const users = AppDataSource.getRepository(User);
    const password = await bcrypt.hash('password123', 10);
    for (const [email, name] of [
        ['user1@sipustaka.test', 'Pengguna Satu'],
        ['user2@sipustaka.test', 'Pengguna Dua'],
    ]) {
        let user = await users.findOne({ where: { email } });
        if (!user) {
            user = users.create({ email, name, password });
            await users.save(user);
        }
    }
    const books = AppDataSource.getRepository(Book);
    const data = [
        ['Laravel untuk Pemula', 'Budi Santoso', 'Informatika', 2021, 10],
        ['Pemrograman Web dengan PHP', 'Siti Aminah', 'Andi Publisher', 2020, 8],
        ['Basis Data MySQL', 'Rudi Hartono', 'Gramedia', 2019, 6],
        ['Algoritma dan Struktur Data', 'Dewi Lestari', 'Erlangga', 2018, 12],
        ['Jaringan Komputer', 'Agus Pratama', 'Informatika', 2022, 5],
    ];
    for (const [judul, penulis, penerbit, tahun_terbit, stok] of data) {
        let book = await books.findOne({ where: { judul } });
        if (!book) {
            book = books.create({ judul, penulis, penerbit, tahun_terbit, stok, cover: null });
            await books.save(book);
        }
    }
    await AppDataSource.destroy();
    console.log('Seeder selesai.');
}
main().catch((error) => {
    console.error(error);
    process.exit(1);
});
//# sourceMappingURL=seed.js.map