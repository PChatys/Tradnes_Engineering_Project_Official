<?php

namespace Tests\Feature;

use Tests\TestCase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Foundation\Testing\RefreshDatabase;
use App\Models\User;
use App\Models\Seller;
use App\Models\Product;
use App\Models\Image_Product;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use App\Models\Company;

class StoreProductTest extends TestCase
{
    protected $user, $seller, $company;
    use RefreshDatabase;

    public function setUp(): void
    {
        parent::setUp();

        // Set up fake storage
        Storage::fake('public');

        // Create a test user and seller
        $this->user = User::factory()->create();
        $this->company = Company::create([
            'name' => 'Test Company',
            'street' => 'Test Street',
            'house_number' => '1',
            'local_number' => '1',
            'city' => 'Test City',
            'zip_code' => '12-345',
            'NIP' => '1234567890',
        ]);
        $this->seller = Seller::create([
            'user_id' => $this->user->id,
            'company_id' => $this->company->company_id,
            'name' => 'Test Seller',
            'surname' => 'Test Surname',
            'phone_number' => '123456789',
        ]);


    }

    public function test_store_product_successfully()
    {
        $this->actingAs($this->user);

        $imageFile = UploadedFile::fake()->image('product.jpg')->size(1000);

        $data = [
            'seller_id' => $this->seller->seller_id,
            'name' => 'Test Product',
            'price' => 100,
            'quantity' => 10,
            'condition' => 'new',
            'length' => 10,
            'width' => 5,
            'height' => 5,
            'weight' => 1,
            'description' => 'This is a test product.',
            'category_id' => 1,
            'image_name' => ['product1', 'product2'],
            'image_file' => [$imageFile, $imageFile],
        ];

        $response = $this->postJson('/api/products', $data);

        $response->assertStatus(200)
                 ->assertJson(['success' => true, 'message' => 'Produkt utworzony pomyślnie']);

        $this->assertDatabaseHas('products', [
            'name' => 'Test Product',
            'seller_id' => $this->seller->seller_id,
        ]);

        $this->assertDatabaseCount('image_products', 2);

        Storage::disk('public')->assertExists('path/to/generated/image1.webp'); // Adjust based on your implementation
    }

    public function test_store_product_with_invalid_image_size()
    {
        $this->actingAs($this->user);

        $largeImageFile = UploadedFile::fake()->image('large.jpg')->size(2000);

        $data = [
            'seller_id' => $this->seller->seller_id,
            'name' => 'Test Product',
            'price' => 100,
            'quantity' => 10,
            'condition' => 'new',
            'length' => 10,
            'width' => 5,
            'height' => 5,
            'weight' => 1,
            'description' => 'This is a test product.',
            'category_id' => 1,
            'image_name' => ['product1'],
            'image_file' => [$largeImageFile],
        ];

        $response = $this->postJson('/api/products', $data);

        $response->assertStatus(500)
                 ->assertJson(['success' => false, 'message' => 'Plik jest za duży']);

        $this->assertDatabaseMissing('products', [
            'name' => 'Test Product',
        ]);
    }

    public function test_store_product_access_denied()
    {
        $this->actingAs($this->user);

        $data = [
            'seller_id' => 999, // Seller ID does not match the logged-in user's seller ID
            'name' => 'Test Product',
            'price' => 100,
            'quantity' => 10,
            'condition' => 'new',
            'length' => 10,
            'width' => 5,
            'height' => 5,
            'weight' => 1,
            'description' => 'This is a test product.',
            'category_id' => 1,
            'image_name' => ['product1'],
            'image_file' => [UploadedFile::fake()->image('product.jpg')->size(1000)],
        ];

        $response = $this->postJson('/api/products', $data);

        $response->assertStatus(403)
                 ->assertJson(['success' => false, 'message' => 'Brak dostępu do zasobu!']);

        $this->assertDatabaseMissing('products', [
            'name' => 'Test Product',
        ]);
    }
}
