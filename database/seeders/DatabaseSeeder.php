<?php

namespace Database\Seeders;

use App\Models\Author;
use App\Models\Book;
use App\Models\BookCopy;
use App\Models\Category;
use App\Models\Publisher;
use App\Models\StaffProfile;
use App\Models\StudentProfile;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create Admin
        User::create([
            'username' => 'admin001',
            'password' => Hash::make('password'),
            'role' => 'admin',
            'status' => 'active',
        ]);

        // Create Students
        $students = [
            ['username' => '11001', 'name' => 'Ahmad Rizki', 'grade' => '10', 'major' => 'RPL'],
            ['username' => '11002', 'name' => 'Siti Nurhaliza', 'grade' => '10', 'major' => 'TKJ'],
            ['username' => '11003', 'name' => 'Budi Santoso', 'grade' => '11', 'major' => 'RPL'],
            ['username' => '11004', 'name' => 'Dewi Lestari', 'grade' => '11', 'major' => 'MM'],
            ['username' => '11005', 'name' => 'Eko Prasetyo', 'grade' => '12', 'major' => 'RPL'],
        ];

        foreach ($students as $s) {
            $user = User::create([
                'username' => $s['username'],
                'password' => Hash::make('password'),
                'role' => 'student',
                'status' => 'active',
            ]);
            StudentProfile::create([
                'user_id' => $user->id,
                'full_name' => $s['name'],
                'grade' => $s['grade'],
                'major' => $s['major'],
            ]);
        }

        // Create Staff
        $staffMembers = [
            ['username' => '22001', 'name' => 'Pak Joko Widodo', 'department' => 'Tata Usaha'],
            ['username' => '22002', 'name' => 'Bu Sri Mulyani', 'department' => 'Kurikulum'],
        ];

        foreach ($staffMembers as $s) {
            $user = User::create([
                'username' => $s['username'],
                'password' => Hash::make('password'),
                'role' => 'staff',
                'status' => 'active',
            ]);
            StaffProfile::create([
                'user_id' => $user->id,
                'full_name' => $s['name'],
                'department' => $s['department'],
            ]);
        }

        // Create Categories
        $categories = ['Fiksi', 'Non-Fiksi', 'Sains', 'Teknologi', 'Sejarah', 'Bahasa'];
        foreach ($categories as $cat) {
            Category::create(['name' => $cat]);
        }

        // Create Authors
        $authors = [
            Author::create(['name' => 'Andrea Hirata']),
            Author::create(['name' => 'Tere Liye']),
            Author::create(['name' => 'Pramoedya Ananta Toer']),
            Author::create(['name' => 'Raditya Dika']),
        ];

        // Create Publishers
        $publishers = [
            Publisher::create(['name' => 'Gramedia Pustaka']),
            Publisher::create(['name' => 'Mizan']),
            Publisher::create(['name' => 'Erlangga']),
        ];

        // Create Books with Copies
        $books = [
            ['title' => 'Laskar Pelangi', 'category_id' => 1, 'author_id' => 1, 'publisher_id' => 1, 'year' => 2005, 'synopsis' => 'Kisah inspiratif anak-anak Belitung yang berjuang meraih mimpi melalui pendidikan.'],
            ['title' => 'Bumi', 'category_id' => 1, 'author_id' => 2, 'publisher_id' => 1, 'year' => 2014, 'synopsis' => 'Petualangan Raib, Seli, dan Ali di dunia paralel yang penuh misteri.'],
            ['title' => 'Bumi Manusia', 'category_id' => 1, 'author_id' => 3, 'publisher_id' => 2, 'year' => 1980, 'synopsis' => 'Novel sejarah tentang perjuangan Minke di era kolonial Belanda.'],
            ['title' => 'Marmut Merah Jambu', 'category_id' => 1, 'author_id' => 4, 'publisher_id' => 1, 'year' => 2010, 'synopsis' => 'Kumpulan cerita lucu tentang kehidupan sehari-hari.'],
            ['title' => 'Ensiklopedia Sains', 'category_id' => 3, 'author_id' => 1, 'publisher_id' => 3, 'year' => 2020, 'synopsis' => 'Buku referensi lengkap tentang berbagai cabang ilmu sains.'],
            ['title' => 'Pemrograman Web Modern', 'category_id' => 4, 'author_id' => 2, 'publisher_id' => 3, 'year' => 2023, 'synopsis' => 'Panduan lengkap belajar pemrograman web dari dasar hingga mahir.'],
        ];

        foreach ($books as $index => $b) {
            $book = Book::create([
                'title' => $b['title'],
                'category_id' => $b['category_id'],
                'author_id' => $b['author_id'],
                'publisher_id' => $b['publisher_id'],
                'publication_year' => $b['year'],
                'synopsis' => $b['synopsis'],
            ]);

            // Create 3 copies per book
            for ($i = 1; $i <= 3; $i++) {
                BookCopy::create([
                    'book_id' => $book->id,
                    'book_code' => 'BK-' . str_pad($index + 1, 3, '0', STR_PAD_LEFT) . '-' . str_pad($i, 2, '0', STR_PAD_LEFT),
                    'condition' => 'good',
                    'status' => 'available',
                ]);
            }
        }
    }
}
