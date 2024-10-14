<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\API\UserController;
use App\Http\Controllers\API\RestApiProductController;
use App\Http\Controllers\API\SellerShopController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});

route::get('/produkty', function () {    
    return Inertia::render('Products');
})->name('products.index');

Route::get('/produkty/{id}/{categoryName}', function ($id, $categoryName) {
    return Inertia::render('Products', [
        'categoryId' => $id,
        'categoryName' => $categoryName,
    ]);
});

Route::get('/produkt/{id}/{name}', function ($id) {
    return Inertia::render('ProductDetail', ['productId' => $id]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');



Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    ///Route::get('/Admin/users_view', [UserController::class, 'index']);
});

//Route::apiResource('users', APIUserController::class);
/*
Route::prefix('api')->group(function () {
    Route::get('/users', [UserController::class, 'index']);
});
*/


route::get('/sklep/produkty', function () {    
    return Inertia::render('MyShop');
})->middleware(['auth', 'verified'])->name('shop.index');

route::get('/sklep/opinie', function () {    
    return Inertia::render('MyShopOpinions');
})->middleware(['auth', 'verified'])->name('shop.opinions');

route::get('/sklep/dodaj-produkt', function () {    
    return Inertia::render('MyShopAddProduct');
})->middleware(['auth', 'verified'])->name('shop.addProduct');

Route::get('/sklep/produkty/edytuj/{productId}/{productSlug}', function ($productId) {
    return Inertia::render('MyShopEditProduct', ['productId' => $productId]);
})->middleware(['auth', 'verified'])->name('shop.editProduct');


Route::get('/koszyk', function () {
    return Inertia::render('ShoppingCart', [
        'userId' => auth()->id(), 
    ]);
})->middleware(['auth', 'verified'])->name('cart');

Route::get('/delivery-and-payment', function () {
    return Inertia::render('DeliveryAndPayment', [
        'userId' => auth()->id(), 
    ]);
})->middleware(['auth', 'verified'])->name('delivery-and-payment');


Route::get('/seller-shop', [SellerShopController::class, 'index'])->name('seller.shop');

route::get('/seller/{seller_id}/opinions', function ($seller_id) {   
    return Inertia::render('SellerOpinions', ['seller_id' => $seller_id]);
})->name('seller.opinions');


require __DIR__.'/auth.php';


