<?php

use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Storage;
use App\Models\Product;
use App\Models\Seller;
use App\Models\User;
use App\Models\Company;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;
use Illuminate\Support\Facades\Artisan;

class StoreProductTest extends TestCase
{
    use RefreshDatabase;


    protected function setUp(): void
    {
        parent::setUp();
        Artisan::call('db:seed');
    }

    public function test_store_product_successfully()
    {
        
        // Tworzymy użytkownika i przypisanego sprzedawcę
        $user = User::factory()->create();
        $company = Company::create([
            'name' => 'Test Company',
            'street' => 'Test Street',
            'house_number' => '1',
            'local_number' => '1',
            'city' => 'Test City',
            'zip_code' => '12-345',
            'NIP' => '1234567890',
        ]);
        $seller = Seller::create([
            'user_id' => $user->id,
            'company_id' => $company->company_id,
            'name' => 'Test Seller',
            'surname' => 'Test Surname',
            'phone_number' => '123456789',
        ]);

        // Zaloguj użytkownika
        Auth::login($user);

        // Przygotowujemy dane dla zapytania
        $data = [
            'seller_id' => $seller->seller_id,
            'name' => 'Test Product',
            'price' => 100.0,
            'quantity' => 10,
            'condition' => 'new',
            'length' => 10.0,
            'width' => 10.0,
            'height' => 10.0,
            'weight' => 10.0,
            'description' => 'Product description',
            'category_id' => 1,
            'image_name' => ['image1.webp'],
            'image_file' => [
                UploadedFile::fake()->image('image1.jpg'),
            ]
        ];

        // Mockujemy dysk do przechowywania plików
        Storage::fake('public');

        // Wykonujemy zapytanie
        $response = $this->postJson('/api/products/add', $data);

        //dd($response->json());

        // Sprawdzamy, czy odpowiedź ma status 200
        $response->assertStatus(200);
        $response->assertJson([
            'success' => true,
            'message' => 'Produkt utworzony pomyślnie',
        ]);

        // Sprawdzamy, czy produkt został zapisany w bazie danych
        $this->assertDatabaseHas('products', [
            'name' => 'Test Product',
            'price' => 100.0,
        ]);

        // Sprawdzamy, czy obrazek został zapisany
        // Storage::disk('public')->assertExists('path_to_image/image1.webp');
    }

    public function test_store_product_with_image_validation_error()
    {
        // Tworzymy użytkownika i przypisanego sprzedawcę
        $user = User::factory()->create();
        $company = Company::create([
            'name' => 'Test Company',
            'street' => 'Test Street',
            'house_number' => '1',
            'local_number' => '1',
            'city' => 'Test City',
            'zip_code' => '12-345',
            'NIP' => '1234567890',
        ]);
        $seller = Seller::create([
            'user_id' => $user->id,
            'company_id' => $company->company_id,
            'name' => 'Test Seller',
            'surname' => 'Test Surname',
            'phone_number' => '123456789',
        ]);

        // Zaloguj użytkownika
        Auth::login($user);

        // Przygotowujemy dane dla zapytania bez pliku
        $data = [
            'seller_id' => $seller->seller_id,
            'name' => 'Test Product',
            'price' => 100.0,
            'quantity' => 10,
            'condition' => 'new',
            'length' => 10,
            'width' => 10,
            'height' => 10,
            'weight' => 10,
            'description' => 'Product description',
            'category_id' => 1,
            'image_name' => ['image1.webp'],
            'image_file' => [],  // Brak pliku
        ];

        // Wykonujemy zapytanie
        $response = $this->postJson('/api/products/add', $data);

        // Sprawdzamy, czy odpowiedź ma status 400 i odpowiedni komunikat
        $response->assertStatus(400);
        $response->assertJson([
            'success' => false,
            'message' => 'Plik nie został przesłany',
        ]);
    }

    public function test_store_product_without_permission()
    {
        // Tworzymy użytkownika, ale bez przypisanego sprzedawcy
        $user = User::factory()->create();
        $company = Company::create([
            'name' => 'Test Company',
            'street' => 'Test Street',
            'house_number' => '1',
            'local_number' => '1',
            'city' => 'Test City',
            'zip_code' => '12-345',
            'NIP' => '1234567890',
        ]);
        $seller = Seller::create([
            'user_id' => $user->id,
            'company_id' => $company->company_id,
            'name' => 'Test Seller',
            'surname' => 'Test Surname',
            'phone_number' => '123456789',
        ]);

        // Zaloguj użytkownika
        Auth::login($user);

        // Przygotowujemy dane dla zapytania
        $data = [
            'seller_id' => $unauthorizedSeller->seller_id, // Inny sprzedawca niż ten przypisany do użytkownika
            'name' => 'Test Product',
            'price' => 100.0,
            'quantity' => 10,
            'condition' => 'new',
            'length' => 10,
            'width' => 10,
            'height' => 10,
            'weight' => 10,
            'description' => 'Product description',
            'category_id' => 1,
            'image_name' => ['image1.webp'],
            'image_file' => [
                UploadedFile::fake()->image('image1.jpg'),
            ]
        ];

        // Wykonujemy zapytanie
        $response = $this->postJson('/api/products/add', $data);

        // Sprawdzamy, czy odpowiedź ma status 403 i odpowiedni komunikat
        $response->assertStatus(403);
        $response->assertJson([
            'success' => false,
            'message' => 'Brak dostępu do zasobu!',
        ]);
    }
}
