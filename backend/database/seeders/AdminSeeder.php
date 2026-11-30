<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    public function run(): void
    {
        $email = env('ADMIN_EMAIL');
        $password = env('ADMIN_PASSWORD');

        if (! $email || ! $password) {
            $this->command?->error('ADMIN_EMAIL dan ADMIN_PASSWORD wajib diisi sebelum menjalankan AdminSeeder.');
            return;
        }

        User::firstOrCreate(
            ['email' => $email],
            [
                'name' => 'Admin Maximal Construction',
                'phone' => '081325255005',
                'address' => 'Dagen, Jaten, Karanganyar, Jawa Tengah',
                'password' => Hash::make($password),
                'role' => 'admin',
                'is_active' => true,
            ]
        );
    }
}