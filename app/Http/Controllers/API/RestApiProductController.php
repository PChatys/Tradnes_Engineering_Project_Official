<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProductRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Products;
use App\Models\Image_products;
use Illuminate\Http\Request;
use App\Models\Product_rating;



class RestApiProductController extends Controller
{
    protected $path_defult = '/Default/img/src/'; // Default path for the image
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        // Fetch all products with their related category and image products
        $products = Products::with('category', 'image_products')->get();
        return response()->json($products);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductRequest $request)
    { 

    
        $data = $request->validated();
        /* na pozniej 
        $extension = pathinfo($data['image_name'], PATHINFO_EXTENSION);
        dd($extension);

        if ($extension === 'jpg' || $extension === 'jpeg') {
            $extension = 'jpg';
        } elseif ($extension === 'png') {
            $extension = 'png';
        } else {
            // Jeśli rozszerzenie nie jest ani jpg ani png, ustaw domyślne na jpg
            $extension = 'jpg';
        }
        */


        // Create a new product using the validated data
        $generateProperName = $this->generateProperName();
        $path = $this->path_defult . $generateProperName;
        $product = Products::create([
            'seller_id' => $data['seller_id'],
            'name' => $data['name'],
            'price' => $data['price'],
            'quantity' => $data['quantity'],
            'condition' => $data['condition'],
            'description' => $data['description'],
            'category_id' => $data['category_id']
        ]);

        // Create a new image associated with the product
        Image_products::create([
            'product_id' => $product->id,
            'image_name' => $data['image_name'],
            'path' => $path,
            'image_proper_name' => $generateProperName, // Generate the proper image name
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Produkt utworzony pomyslnie'
        ], 200);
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
        //$product = Products::with('categories', 'image_products')->find($id);
        
        if ($product) {
            return response()->json($product);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Nie znaleziono produktu'
            ], 404);
        }
    }

    /**
     * Update the specified resource in storage.
     */
    public function update($id, UpdateProductRequest $request)
    {
        
        $product = Products::find($id);

        if ($product) {
            
            $data = $request->validated();

            // Update the product with the validated data
            $product-> seller_id = $data['seller_id'] ?? $product->seller_id;
            $product-> name = $data['name'] ?? $product->name;
            $product-> price = $data['price'] ?? $product->price;
            $product-> quantity = $data['quantity'] ?? $product->quantity;
            $product-> condition = $data['condition'] ?? $product->condition;
            $product-> description = $data['description'] ?? $product->description;
            $product-> category_id = $data['category_id'] ?? $product->category_id;
            $product->save();

            // Find or create an associated image record
            $image = Image_products::where('product_id', $product->id)->first();
            if ($image) {
                // If the image exists, update it
                $image-> image_name = $data['image_name'] ?? $image->image_name;
                $path = $this->path_defult . $image->image_proper_name;
                $image-> path = $path;
                $image->save();
            } else {
                // If no image exists, create a new image associated with the product
                $generateProperName = $this->generateProperName();
                $path = $this->path_defult . $generateProperName;
                Image_products::create([
                    'product_id' => $product->id,
                    'image_name' => $data['image_name'],
                    'path' => $path,
                    'image_proper_name' => $generateProperName, // Generate proper name
                ]);
            }

            return response()->json([
                'success' => true,
                'message' => ' Produkt zostal zaktualizowany'
            ], 200);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Nie znaleziono produktu'
            ], 404);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        // Find the product by ID
        $product = Products::find($id);

        if ($product) {
            $image_produkt = Image_products::where('product_id', $product->id)->first();
            $product_rating = Product_rating::where('product_id', $product->id)->first();
            // Delete the product
            $image_produkt->delete();
            $product_rating->delete();
            $product->delete();
            

            return response()->json([
                'success' => true,
                'message' => 'Produkt zostal pomyslnie usuniety'
            ], 200);
        } else {
            return response()->json([
                'success' => false,
                'message' => 'Produkt nie istnieje'
            ], 404);
        }
    }

    public function showByCategory($id)
    {
        // Find all products by category ID with their related category and image products
        $products = Products::where('category_id', $id)->with('category', 'image_products')->get();
        return response()->json($products);
    }
    public function showBySeller($id)
    {
        // Find all products by seller ID with their related category and image products
        $products = Products::where('seller_id', $id)->with('category', 'image_products')->get();
        return response()->json($products);
    }

    
}
