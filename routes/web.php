<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\API\UserController;
use App\Http\Controllers\API\RestApiProductController;
use App\Http\Controllers\API\SellerShopController;

Route::get('/', function () {
    return Inertia::render('Index', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
});

Route::get('/dashboard', function () {
    $user = auth()->user();

    if ($user && $user->type === 2) {
        return redirect()->route('shop.index');
    }
    return Inertia::render('Index');
})->middleware(['auth', 'verified'])->name('dashboard');


Route::middleware('auth')->group(function () {
    Route::get('/moje-konto', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/moje-konto', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/moje-konto', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::get('/moje-konto/wiadomosci', function () {  
    $user = auth()->user();
    if (!$user) {
        abort(403, 'Access denied');
    }  
    return Inertia::render('UserMessages');
})->name('profile.messages');

Route::get('/moje-konto/ulubione', function () {  
    $user = auth()->user();
    if (!$user) {
        abort(403, 'Access denied');
    }  
    return Inertia::render('UserFavorites');
})->name('profile.favorites');

// ---------------------------- Products list---------------------------- //
Route::get('/produkty', function () {    
    $user = auth()->user();
    if ($user && $user->type === 2) {
        abort(403, 'Access denied');
    }
    return Inertia::render('Products');
})->name('products.index');

Route::get('/produkty/{id}/{categoryName}', function ($id, $categoryName) {
    $user = auth()->user();
    if ($user && $user->type === 2) {
        abort(403, 'Access denied');
    }
    return Inertia::render('Products', [
        'categoryId' => $id,
        'categoryName' => $categoryName,
    ]);
});

// ---------------------------- Product detail---------------------------- //
Route::get('/produkt/{productName}/{productId}', function ($productName, $productId) {
    $user = auth()->user();
    if ($user && $user->type === 2) {
        abort(403, 'Access denied');
    }
    return Inertia::render('ProductDetail', [
        'productName' => $productName,
        'productId' => $productId
    ]);
})->name('product');

// ---------------------------- My shop---------------------------- //
Route::get('/sklep/produkty', function () {    
    $user = auth()->user();
    if ($user && $user->type === 1) {
        abort(403, 'Access denied');
    }
    return Inertia::render('MyShop');
})->middleware(['auth', 'verified'])->name('shop.index');

Route::get('/sklep/opinie', function () {    
    $user = auth()->user();
    if ($user && $user->type === 1) {
        abort(403, 'Access denied');
    }
    return Inertia::render('MyShopOpinions');
})->middleware(['auth', 'verified'])->name('shop.opinions');

Route::get('/sklep/dodaj-produkt', function () {    
    $user = auth()->user();
    if ($user && $user->type === 1) {
        abort(403, 'Access denied');
    }
    return Inertia::render('MyShopAddProduct');
})->middleware(['auth', 'verified'])->name('shop.addProduct');

Route::get('/sklep/produkty/edytuj/{productId}/{productSlug}', function ($productId) {
    $user = auth()->user();
    if ($user && $user->type === 1) {
        abort(403, 'Access denied');
    }
    return Inertia::render('MyShopEditProduct', ['productId' => $productId]);
})->middleware(['auth', 'verified'])->name('shop.editProduct');

// ---------------------------- cart---------------------------- //
Route::get('/koszyk', function () {
    $user = auth()->user();
    if ($user->type !== 2) {
        abort(403, 'Access denied');
    }
    return Inertia::render('ShoppingCart', [
        'userId' => $user->id,
    ]);
})->middleware(['auth', 'verified'])->name('cart');

Route::get('/zamówienie', function () {
    $user = auth()->user();
    if ($user->type === 2) {
        abort(403, 'Access denied');
    }
    return Inertia::render('DeliveryAndPayment', [
        'userId' => $user->id, 
    ]);
})->middleware(['auth', 'verified'])->name('delivery-and-payment');

// ---------------------------- Seller shop---------------------------- //
Route::get('/uzytkownik/{sellerId}/{sellerName}', function ($sellerId, $sellerName) {
    $user = auth()->user();
    if ($user && $user->type === 2) {
        abort(403, 'Access denied');
    }
    return Inertia::render('SellerShop', ['sellerId' => $sellerId, 'sellerName' => $sellerName]);
})->name('seller.shop');

Route::get('/uzytkownik/{sellerId}/{sellerName}/opinie', function ($sellerId, $sellerName) {
    $user = auth()->user();
    if ($user && $user->type === 2) {
        abort(403, 'Access denied');
    }
    return Inertia::render('SellerOpinions', ['sellerId' => $sellerId, 'sellerName' => $sellerName]);
})->name('seller.opinions');

Route::get('/uzytkownik/{sellerId}/{sellerName}/{categoryId}/{categoryName}', function ($sellerId, $sellerName, $categoryId, $categoryName) {
    $user = auth()->user();
    if ($user && $user->type === 2) {
        abort(403, 'Access denied');
    }
    return Inertia::render('SellerShop', [
        'sellerId' => $sellerId,
        'sellerName' => $sellerName,
        'categoryId' => $categoryId,
        'categoryName' => $categoryName
    ]);
})->name('seller.category');



require __DIR__.'/auth.php';


