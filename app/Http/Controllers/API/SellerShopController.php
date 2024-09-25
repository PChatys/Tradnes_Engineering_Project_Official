<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SellerShopController extends Controller
{
    public function index(Request $request)
    {
        $categoryId = $request->query('categoryId');
        $sellerId = $request->query('sellerId');
        
        return Inertia::render('SellerShop', [
            'categoryId' => $categoryId,
            'sellerId' => $sellerId,
        ]);
    }

}

