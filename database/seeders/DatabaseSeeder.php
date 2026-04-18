<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\EnrollmentStatus;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::create([
            'name' => 'Test Staff',
            'email' => 'staff@example.com',
            'password' => Hash::make('staff@123'),
            'role' => 'staff',
        ]);

        $statuses = [
            1 => 'Pending', // Default
            2 => 'Approved',
            3 => 'Rejected',
        ];

        foreach ($statuses as $id => $status) {
            EnrollmentStatus::create([
                'id' => $id,
                'name' => $status,
            ]);
        }
    }
}
