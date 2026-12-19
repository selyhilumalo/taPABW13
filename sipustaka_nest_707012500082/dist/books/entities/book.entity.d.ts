export declare class Book {
    id: number;
    judul: string;
    penulis: string;
    penerbit: string;
    tahun_terbit: number;
    stok: number;
    cover: string | null;
    created_at: Date;
    updated_at: Date;
    cover_url?: string | null;
}
