<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\FilterProductRequest;
use App\Http\Requests\ProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Product;
use App\Models\Image_Product;
use Illuminate\Http\Request;
use App\Models\Product_Rating;
use Illuminate\Support\Facades\DB;
USE Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;



class RestApiProductController extends Controller
{
    protected $path_defult = '../../productsImages/'; // Default path for the image
    protected $perPage = 21; // Number of products per page
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Fetch all products with their related category and image products

        $products = Product::with([
            
            'category'=> function ($query) {
                $query->select('category_id', 'name');  // Select only the necessary columns
            }, 
            'image_product'=> function ($query) {
                $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name');  // Select only the necessary columns
            }
            
            ])->paginate($this->perPage);
        if($products->isEmpty())
        {
            return $responseContent = json_encode(['success' => false, 'message' => 'Brak produktów w bazie danych!'], JSON_UNESCAPED_UNICODE, 404);
        }
        else{   return response()->json($products);   }
        
    }



    public function products_filter(FilterProductRequest $request)
{
    $data = $request->validated();
                
    $products = Product::query();  // Standardowy query builder

    // Add filters by category if provided
    if (isset($data['category_id']) && $data['category_id'] != null) {
        $products = $products->where('category_id', $data['category_id']);
    }

    // Process filter type if provided 
    if (isset($data['filter_type']) && $data['filter_type'] != null) {
        switch ($data['filter_type']) {
            case 'price_asc':
                $products = $products->orderBy('price', 'asc')->orderBy('name', 'asc');
                break;
            case 'price_desc':
                $products = $products->orderBy('price', 'desc')->orderBy('name', 'asc');
                break;
            case 'rating_asc':
                $products = $products->leftJoin('products_rating', 'products.product_id', '=', 'products_rating.product_id')
                                     ->select('products.*', DB::raw('COALESCE(AVG(products_rating.rating), 0) as avg_rating'))
                                     ->groupBy('products.product_id')
                                     ->orderBy('avg_rating', 'asc')->orderBy('name', 'asc');
                break;
            case 'rating_desc':
                $products = $products->leftJoin('products_rating', 'products.product_id', '=', 'products_rating.product_id')
                                     ->select('products.*', DB::raw('COALESCE(AVG(products_rating.rating), 0) as avg_rating'))
                                     ->groupBy('products.product_id')
                                     ->orderBy('avg_rating', 'desc')->orderBy('name', 'asc');
                break;
            case 'name_asc':
                $products = $products->orderBy('name', 'asc');
                break;
            case 'name_desc':
                $products = $products->orderBy('name', 'desc');
                break;
            default:
                
                break;
        }
    }

    $products = $products->with([
        'category' => function ($query) {
            $query->select('category_id', 'name');  // Select only the necessary columns
        }, 
        'image_product' => function ($query) {
            $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name'); // Select only the necessary column
        }
    ])->paginate($this->perPage);

    // Return a response if no products are found
    if ($products->total() === 0) {
        return response()->json(['success' => false, 'message' => 'Brak produktów w bazie danych!'], 404, [], JSON_UNESCAPED_UNICODE);
    } else {
        return response()->json($products);
    }
}



    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductRequest $request)
    {
        DB::beginTransaction();  
        try {
            $data = $request->validated();

            $product = Product::create([
                'seller_id' => $data['seller_id'],
                'name' => $data['name'],
                'price' => $data['price'],
                'quantity' => $data['quantity'],
                'condition' => $data['condition'],
                'description' => $data['description'],
                'category_id' => $data['category_id']
            ]);

            ///////////////////////////////////////////////////////////////////////////
            
            // Temporarily commented out code for image extension handling
            /*
            $extension = pathinfo($data['image_name'], PATHINFO_EXTENSION);
            dd($extension);

            if ($extension === 'jpg' || $extension === 'jpeg') {
                $extension = 'jpg';
            } elseif ($extension === 'png') {
                $extension = 'png';
            } else {
                // If the extension is neither jpg nor png, default to jpg
                $extension = 'jpg';
            }
            */

            ///////////////////////////////////////////////////////////////////////////

            // Create a new image associated with the product
            if ($request->hasFile('image_file')) {
                $image = $request->file('image_file');
                $generateProperName = $this->generateProperName();
                $path = $this->path_defult . $generateProperName . '.webp';

                // Use GD Library to convert and save the image
                $imageResource = imagecreatefromstring(file_get_contents($image->getRealPath()));
                if ($imageResource === false) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Invalid image data.'
                    ], 400);
                }

                // Convert to webp and save
                imagepalettetotruecolor($imageResource);
                imagewebp($imageResource, public_path($path), 90);
                imagedestroy($imageResource);

                // Create a new image associated with the product
                Image_Product::create([
                    'product_id' => $product->product_id,
                    'image_name' => $data['image_name'],
                    'path' => $path,
                    'image_proper_name' => $generateProperName,
                ]);
            } else {
                // Return an error if no file is uploaded
                return response()->json([
                    'success' => false,
                    'message' => 'Nie przesłano pliku obrazu.'
                ], 400);
            } 
            
            DB::commit();
            return  $responseContent = json_encode(['success' => true,'message' => 'Produkt utworzony pomyślnie'], JSON_UNESCAPED_UNICODE,200);
        } catch (\Exception $e) {
            
            DB::rollBack();
            Log::error('Product creation error: ' . $e->getMessage());
            return  $responseContent = json_encode(['success' => false,'message' => 'Błąd podczas tworzenia produktu'], JSON_UNESCAPED_UNICODE,500);
        }
    }

    /**
     * Generate a unique proper name for the image.
     */
    private function generateProperName()
    {
        // Generate a random 7-digit number
        $randomNumber = random_int(1000000, 9999999);
        
        // Get the current date and time in 'YmdHis' format (YearMonthDayHourMinuteSecond)
        $currentDateTime = now()->format('YmdHis');
        
        // Combine the random number and the current date-time to form the proper name
        return $randomNumber . '_' . $currentDateTime;
    }

    /**
     * Display the specified product resource.
     */
    public function show($id)
    {
        // Find the product by ID with its related category and image products
        $product = Product::with([
            'category' => function ($query) {
                $query->select('category_id', 'name');  // Select only the necessary columns
            },
            'image_product' => function ($query) {
                $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name');  // Select only the necessary columns
            },
            'seller' => function ($query) {
                $query->select('seller_id', 'company_id', 'name', 'surname', 'phone_number')  // Select necessary columns
                    ->with('company:company_id,name');  // Include company information
            }
            ])->find($id);
        if ($product) {
            return response()->json($product);
        } else {
            return  $responseContent = json_encode(['success' => false,'message' => 'Nie znaleziono produktu'], JSON_UNESCAPED_UNICODE,404);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, UpdateProductRequest $request)
    {
        DB::beginTransaction();  
        try {
            $product = Product::find($id);

            if ($product) {
                $data = $request->validated();

                // Update the product with the validated data
                $product->seller_id = $data['seller_id'] ?? $product->seller_id;
                $product->name = $data['name'] ?? $product->name;
                $product->price = $data['price'] ?? $product->price;
                $product->quantity = $data['quantity'] ?? $product->quantity;
                $product->condition = $data['condition'] ?? $product->condition;
                $product->description = $data['description'] ?? $product->description;
                $product->category_id = $data['category_id'] ?? $product->category_id;
                $product->save();

                // Find or create an associated image record
                $image = Image_Product::where('product_id', $product->product_id)->first();
                if ($image) 
                {
                    // If the image exists, update it
                    $image->image_name = $data['image_name'] ?? $image->image_name;
                    $path = $this->path_defult . $image->image_proper_name;
                    $image->path = $path;
                    $image->save();
                } 
                else 
                {
                    // If no image exists, create a new image associated with the product
                    $generateProperName = $this->generateProperName();
                    $path = $this->path_defult . $generateProperName;
                    Image_Product::create([
                        'product_id' => $product->id,
                        'image_name' => $data['image_name'],
                        'path' => $path,
                        'image_proper_name' => $generateProperName, // Generate proper name
                    ]);
                }
                DB::commit();
                return  $responseContent = json_encode(['success' => true,'message' => 'Produkt został zaktualizowany'], JSON_UNESCAPED_UNICODE,200);   
            } 
            else 
            {
                DB::rollBack();
                return  $responseContent = json_encode(['success' => false,'message' => 'Nie znaleziono produktu'], JSON_UNESCAPED_UNICODE,404);
            }
        } catch (\Exception $e) {
            
            DB::rollBack();
            return  $responseContent = json_encode(['success' => false,'message' => 'Błąd podczas aktualizacji produktu'], JSON_UNESCAPED_UNICODE,500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        DB::beginTransaction(); 
        try {
            $product = Product::find($id);

            if ($product) 
            {
                $image_produkt = Image_Product::where('product_id', $product->product_id)->get();
                $product_rating = Product_Rating::where('product_id', $product->product_id)->get();

                if ($image_produkt->isNotEmpty()) {
                    $image_produkt->each(function($image) {
                        $image->delete();
                    });
                }
    
                if ($product_rating->isNotEmpty()) {
                    $product_rating->each(function($rating) {
                        $rating->delete();
                    });
                }
                
                $product->delete();
                DB::commit();
                return  $responseContent = json_encode(['success' => true,'message' => 'Produkt został pomyślnie usunięty'], JSON_UNESCAPED_UNICODE,200);
            } 
            else 
            {
                DB::rollBack();
                return  $responseContent = json_encode(['success' => false,'message' => 'Produkt nie istnieje'], JSON_UNESCAPED_UNICODE,404);
            }
        } catch (\Exception $e) {
            Log::error($e->getMessage());
            DB::rollBack();
            return  $responseContent = json_encode(['success' => false,'message' => 'Błąd podczas usuwania produktu'], JSON_UNESCAPED_UNICODE,500);
        }
    }

    public function showByCategory($id)
    {
        // Find all products by category ID with their related category and image products
        $products = Product::where('category_id', $id)->with([
            'category' => function ($query) {
                $query->select('category_id', 'name');  // Select only the necessary columns
            }, 
            'image_product' => function ($query) {
                $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name');  // Select only the necessary columns
            }
            ])->paginate($this->perPage);
        if($products->isEmpty())
        {
            return $responseContent = json_encode(['success' => false, 'message' => 'Brak produktów w danej kategorii!'], JSON_UNESCAPED_UNICODE, 404);
        }
        else{   return response()->json($products);   }
        
    }
    public function showBySeller($id)
    {
        // Find all products by seller ID with their related category and image products
        $products = Product::where('seller_id', $id)->with([
            'category' => function ($query) {
                $query->select('category_id', 'name');  // Select only the necessary columns
            },
            'image_product' => function ($query) {
                $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name');  // Select only the necessary columns
            }
            ])->paginate($this->perPage);
        if($products->isEmpty())
        {
            return $responseContent = json_encode(['success' => false, 'message' => 'Brak produktów tego sprzedawcy!'], JSON_UNESCAPED_UNICODE, 404);
        }
        else{   return response()->json($products);   }
        
    }



    

    
}