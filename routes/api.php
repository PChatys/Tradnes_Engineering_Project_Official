<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\UserController;
use App\Http\Controllers\API\ClientsController;
use App\Http\Controllers\API\RestApiRegisteredUserController;
use App\Http\Controllers\API\RestApiSellerController;
use App\Http\Controllers\API\RestApiProductController;
use App\Http\Controllers\API\RestApiCategoryController;
use App\Http\Controllers\API\RestApiProductRatingController;
use App\Http\Controllers\API\RestApiPrizesController;
use App\Http\Controllers\API\RestApiPointController;
use App\Http\Controllers\API\RestApiPrizeUsedController;
use App\Http\Controllers\API\RestApiMessageController;
use  App\Http\Controllers\API\RestApiBasketController;
use App\Http\Controllers\API\RestApiMessageArchiveController;



Route::middleware('guest')->group(function () {
 
    Route::post('/register/new',[RestApiRegisteredUserController::class, 'NewRegister']); // Register new user

    
    
});


//Route::prefix('api')->group(function () {
    Route::middleware('api')->group(function () {

        //Users
        Route::get('/users/list', [UserController::class, 'index']);  // List users
        Route::delete('/users/delete/{id}', [UserController::class, 'destroy']); // Delete user
        Route::put('/users/update/{id}', [UserController::class, 'update']); // Update user (Univesal update data in clients table and sellers table)
        Route::patch('/users/update/{id}', [UserController::class, 'update']); // Update user

        //Cliets
        Route::get('/clients/list', [ClientsController::class, 'index']); // List clients
        
        //Sellers
        Route::get('/sellers/list', [RestApiSellerController::class, 'index']); // List sellers

  //Kacper Jazda | Do roboty 
        //|
        //|
        //|
        //V
        //Products
        Route::get('/products/list', [RestApiProductController::class, 'index']);   // List products
        Route::get('/products/{id}', [RestApiProductController::class, 'show']);   // Show product
        Route::post('/products/add', [RestApiProductController::class, 'store']);   // Add product
        Route::delete('/products/delete/{id}', [RestApiProductController::class, 'destroy']); // Delete product
        Route::put('/products/update/{id}', [RestApiProductController::class, 'update']); // Update product
        Route::patch('/products/update/{id}', [RestApiProductController::class, 'update']); // Update product
        Route::get('/products/list_seller/{id}', [RestApiProductController::class, 'showBySeller']); // Show product by id_seller
        Route::get('/products/list_category/{id}', [RestApiProductController::class, 'showByCategory']); // Show product by id_category

        //Rating products 
        Route::get('/rating_products/list', [RestApiProductRatingController::class, 'index']); // List rating products
        Route::post('/rating_products/add', [RestApiProductRatingController::class, 'store']); // Add rating product
        Route::get('/rating_products/show/{id}', [RestApiProductRatingController::class, 'show']); // Show rating product by id
        Route::get('/rating_products/show_product/{id}', [RestApiProductRatingController::class, 'show_by_id_product']); // Show rating product by id_product
        Route::delete('/rating_products/delete/{id}', [RestApiProductRatingController::class, 'destroy']); // Delete rating product
        Route::put('/rating_products/update/{id}', [RestApiProductRatingController::class, 'update']); // Update rating product
        Route::patch('/rating_products/update/{id}', [RestApiProductRatingController::class, 'update']); // Update rating product

        //Catgory products

        Route::get('/categories/list', [RestApiCategoryController::class, 'index']);  // List categories
        Route::post('/categories/add', [RestApiCategoryController::class, 'store']);  // Add category
        Route::delete('/categories/delete/{id}', [RestApiCategoryController::class, 'destroy']); // Delete category
        Route::put('/categories/update/{id}', [RestApiCategoryController::class, 'update']); // Update category
        Route::patch('/categories/update/{id}', [RestApiCategoryController::class, 'update']); // Update category


        //++_+_+__
        //Prize
        Route::get('/prizes/list', [RestApiPrizesController::class, 'index']);  // List prizes
        Route::post('/prizes/add', [RestApiPrizesController::class, 'store']);  // Add prize
        Route::delete('/prizes/delete/{id}', [RestApiPrizesController::class, 'destroy']); // Delete prize
        Route::put('/prizes/update/{id}', [RestApiPrizesController::class, 'update']); // Update prize
        Route::patch('/prizes/update/{id}', [RestApiPrizesController::class, 'update']); // Update prize


       //Point
       Route::get('/points/list', [RestApiPointController::class, 'index']);  // List points
        Route::post('/points/add', [RestApiPointController::class, 'store']);  // Add points
        Route::delete('/points/delete/{id}', [RestApiPointController::class, 'destroy']); // Delete points
        Route::put('/points/update/{id}', [RestApiPointController::class, 'update']); // Update points
        Route::patch('/points/update/{id}', [RestApiPointController::class, 'update']); // Update points

        //Prize usage

        Route::get('/prizes_usage/list', [RestApiPrizeUsedController::class, 'index']);  // List prizes usage
        Route::post('/prizes_usage/add', [RestApiPrizeUsedController::class, 'store']);  // Add prize usage
        Route::delete('/prizes_usage/delete/{id}', [RestApiPrizeUsedController::class, 'destroy']); // Delete prize usage
        Route::put('/prizes_usage/update/{id}', [RestApiPrizeUsedController::class, 'update']); // Update prize usage
        Route::patch('/prizes_usage/update/{id}', [RestApiPrizeUsedController::class, 'update']); // Update prize usage

        //Conditions_for_awarding_points

        Route::get('/conditions_for_awarding_points/list', [RestApiPointController::class, 'index']);  // List conditions for awarding points
        Route::post('/conditions_for_awarding_points/add', [RestApiPointController::class, 'store']);  // Add conditions for awarding points
        Route::delete('/conditions_for_awarding_points/delete/{id}', [RestApiPointController::class, 'destroy']); // Delete conditions for awarding points
        Route::put('/conditions_for_awarding_points/update/{id}', [RestApiPointController::class, 'update']); // Update conditions for awarding points
        Route::patch('/conditions_for_awarding_points/update/{id}', [RestApiPointController::class, 'update']); // Update conditions for awarding points

        //Messages

        Route::get('/messages/list', [RestApiMessageController::class, 'index']);  // List messages
        Route::post('/messages/add', [RestApiMessageController::class, 'store']);  // Add message (name is source path your file)
        Route::delete('/messages/delete/{id}', [RestApiMessageController::class, 'destroy']); // Delete message by message id
        Route::delete('/messages/delete_by_chat_id/{chat_id}', [RestApiMessageController::class, 'destroy_by_chat_id']); // Delete messages by chat_id
        


        //Basket

        Route::get('/basket/list', [RestApiBasketController::class, 'index']);  // List basket
        Route::post('/basket/add', [RestApiBasketController::class, 'store']);  // Add basket
        Route::put('/basket/update/{id}', [RestApiBasketController::class, 'update']); // Update basket by id content_basket
        Route::patch('/basket/update/{id}', [RestApiBasketController::class, 'update']); // Update basket by id content_basket
        Route::delete('/basket/delete/{id}', [RestApiBasketController::class, 'destroy']); // Delete basket by id user 
        Route::delete('/basket/destroy_session_shopping_by_user_id/{id}', [RestApiBasketController::class, 'destroy_session_shopping_by_user_id']); // Delete basket by id user
        Route::get('/basket/show_by_user_id/{id}', [RestApiBasketController::class, 'show_basket_user']); // Show basket by id user



        //Archive messages
        Route::get('/archive_messages/list', [RestApiMessageArchiveController::class, 'index_archive']);  // List archive messages
        Route::post('/archive_messages/add', [RestApiMessageArchiveController::class, 'store']);  // Add archive message






        //employee

        

        //Archive messages

        //Archive orders

         //Order details

        

        
        
        //list order iteams


        //





    });
//});

?>