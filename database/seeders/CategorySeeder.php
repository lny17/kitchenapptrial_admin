<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Blenders', 'slug' => 'blenders', 'description' => 'High-performance blenders for all your needs', 'is_active' => true],
            ['name' => 'Coffee Makers', 'slug' => 'coffee-makers', 'description' => 'Brew the perfect cup every time', 'is_active' => true],
            ['name' => 'Toasters', 'slug' => 'toasters', 'description' => 'Perfectly toasted bread every morning', 'is_active' => true],
            ['name' => 'Stand Mixers', 'slug' => 'stand-mixers', 'description' => 'Powerful mixing for all your baking needs', 'is_active' => true],
            ['name' => 'Air Fryers', 'slug' => 'air-fryers', 'description' => 'Healthy frying with less oil', 'is_active' => true],
            ['name' => 'Food Processors', 'slug' => 'food-processors', 'description' => 'Versatile food processors for all your kitchen needs', 'is_active' => true],
            ['name' => 'Kettles', 'slug' => 'kettles', 'description' => 'Fast boiling electric kettles', 'is_active' => true],
            ['name' => 'Microwaves', 'slug' => 'microwaves', 'description' => 'Convenient microwave ovens for quick meals', 'is_active' => true],
            ['name' => 'Juicers', 'slug' => 'juicers', 'description' => 'Extract fresh juice from fruits and vegetables', 'is_active' => true],
            ['name' => 'Rice Cookers', 'slug' => 'rice-cookers', 'description' => 'Perfect rice every time', 'is_active' => true],
        ];

        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['slug' => $category['slug']],
                $category
            );
        }
    }
}
