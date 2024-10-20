<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\FilterProductBySellerIDRequest;
use App\Http\Requests\FilterProductRequest;
use App\Http\Requests\ProductRequest;
use App\Http\Requests\SellerIDRequest;
use App\Http\Requests\UpdateProductRequest;
use App\Models\Product;
use App\Models\Image_Product;
use Illuminate\Http\Request;
use App\Models\Product_Rating;
use Illuminate\Support\Facades\DB;
USE Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\ImageManager;
use Illuminate\Support\Facades\Crypt;
use App\Http\Requests\UpdateProductPhotoRequest;






class RestApiProductController extends Controller
{
    protected $path_defult = 'product_img/'; // Default path for the image
    protected $perPage = 21; // Number of products per page
    /**
     * Display a listing of the resource.
     */
    /*
    public function index()
    {
        // Fetch all products with their related category and image products

        $products = Product::with([
            
            'category'=> function ($query) {
                $query->select('category_id', 'name');  // Select only the necessary columns
            }, 
            'image_product'=> function ($query) {
                $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name');  // Select only the necessary columns
            },
            'product_rating'=> function ($query) {
                $query->select('rating_id', 'product_id', 'rating');  // Select only the necessary columns
            }
            
            ])->paginate($this->perPage);
        if($products->isEmpty())
        {
            return $responseContent = json_encode(['success' => false, 'message' => 'Brak produktów w bazie danych!'], JSON_UNESCAPED_UNICODE, 404);
        }
        else{   return response()->json($products);   }
        
    }
        */
        

    
    public function index()
    {
        // Fetch all products with their related category, image products, and average product rating
        $products = Product::with([
            'category' => function ($query) {
                $query->select('category_id', 'name');  // Select only the necessary columns
            }, 
            'image_product' => function ($query) {
                $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name');  // Select only the necessary columns
            },
            'product_rating' => function ($query) {
                $query->select('product_id', DB::raw('AVG(rating) as average_rating'), DB::RAW('COUNT(rating) as count_rating'))  // Calculate the average rating
                    ->groupBy('product_id');  // Group by product ID
            }
        ])->paginate($this->perPage);

        // Check if products are empty
        if ($products->isEmpty()) 
        {
            return response()->json(['success' => false, 'message' => 'Brak produktów w bazie danych!'], 404);
        } 
        else {  
             return response()->json($products); }
    }
       



    public function products_filter(FilterProductRequest $request)
    {
        //dd($request->validated());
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

        if (isset($data['seller_id']) && $data['seller_id'] != null) {
            $products = $products->where('seller_id', $data['seller_id']);
        }

        $products = $products->with([
            'category' => function ($query) {
                $query->select('category_id', 'name');  // Select only the necessary columns
            }, 
            'image_product' => function ($query) {
                $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name'); // Select only the necessary column
            },
            'product_rating' => function ($query) {
                    $query->select('product_id', DB::raw('AVG(rating) as average_rating'), DB::RAW('COUNT(rating) as count_rating'))  // Calculate the average rating
                        ->groupBy('product_id');  // Group by product ID
                }
        ])->paginate($this->perPage);

        // Return a response if no products are found
        if ($products->total() === 0) {
            return response()->json(['success' => false, 'message' => 'Brak produktów w bazie danych!'], 404, [], JSON_UNESCAPED_UNICODE);
        } else {
            return response()->json($products);
        }
    }
    
    public function filter_product_seller_id(FilterProductRequest $request)
    {
        $data = $request->validated();

        
    // Validate the seller ID
    $validator = validator($data, [
        'seller_id' => 'required|integer|exists:sellers,seller_id'
    ], [
        'seller_id.required' => 'Seller_id jest wymagany!', 
        'seller_id.integer' => 'Seller_id musi być liczbą całkowitą!',
        'seller_id.exists' => 'Seller_id nie istnieje w bazie!'
    ]);

    
    if ($validator->fails()) {
        
        return response()->json(['success' => false,'message' => $validator->errors()->first()], 422);
    }

    $product = $this->products_filter($request);

    return response()->json(['success' => true,'product' => $product]);

        
    }





    /**
     * Store a newly created resource in storage.
     */
    public function store(ProductRequest $request)
    {
        $table_image_name = [] ;
        $table_path =[];
        DB::beginTransaction();  
        try {
            
            $data = $request->validated();
            $imagesNames = $request->input('image_name');
    
           // Upload the image file to the server
            ///////////////////////////////////////////////////////////////////////////
            // Check if the image file was uploaded
            $files = $request->file('image_file');
            
            if (!$files) 
            {
                return response()->json(['success' => false, 'message' => 'Plik nie został przesłany'], 400);
            }
            // Check if the default path exists, if not, create it
            if (!Storage::disk('public')->exists($this->path_defult)) 
            {
                 Storage::disk('public')->makeDirectory($this->path_defult);
            }

            // Check if the image file is valid
            foreach($files as $file)
            {

                $size = $file->getSize();

                if($size >1500000)
                {
                    return $responseContent = json_encode(['success' => false,'message' => 'Plik jest za duży'], JSON_UNESCAPED_UNICODE,500);
                }
                
                // Create a new product using the validated data
                $generateProperName = $this->generateProperName(). '.webp';
                $path =asset('storage/' . $this->path_defult . $generateProperName); 
                
                $table_image_name[] = $generateProperName;
                $table_path[] = $path;

                // Convert the image to WebP format
                $manager = ImageManager::gd();
                $image = $manager->read($file);
                $encoded_file =$image->toWebp(90);
                

                // Save the image file to the server
                Storage::disk('public')->put($this->path_defult . $generateProperName, $encoded_file);
            }
            
            $length = count($table_image_name);
        
            ///////////////////////////////////////////////////////////////////////////

            $product = Product::create([
                'seller_id' => $data['seller_id'],
                'name' => $data['name'],
                'price' => $data['price'],
                'quantity' => $data['quantity'],
                'condition' => $data['condition'],
                'description' => $data['description'],
                'category_id' => $data['category_id']
            ]);
            // Create a new image associated with the product
            for( $i=0; $i <$length; $i++)
            {
            
                Image_Product::create([
                    'product_id' => $product->product_id,
                    'image_name' => $imagesNames[$i],
                    'path' => $table_path[$i],
                    'image_proper_name' => $table_image_name[$i], // Generate proper name
                ]);
            
            }
            DB::commit();
            return  $responseContent = json_encode(['success' => true,'message' => 'Produkt utworzony pomyślnie'], JSON_UNESCAPED_UNICODE,200);
        } catch (\Exception $e) {
            
            DB::rollBack();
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
                $query->select('image_product_id', 'product_id', 'image_name', 'path', 'image_proper_name')->orderBy('image_product_id', 'asc');  // Select only the necessary columns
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
        $data = $request->validated();
       
        DB::beginTransaction();  
        try {

            $product = Product::with('image_product')->find($id);

            if ($product) 
            {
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

                /*
                //////////////////////////////////////////////////////////////////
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
                    */
                
                //////////////////////////////////////////////////////////////////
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

    public function update_photo($id , UpdateProductPhotoRequest $request)
    {
        
        $data = $request->validated();

        $table_image_name = [];
        $table_path = [];
        $fileNames = [];
        $imagesNamesNew = isset($data['image_name_new']) ? $data['image_name_new'] : [];
        $table_path = isset($data['image_path']) ? $data['image_path'] : [];
        $files = $request->file('image_file');
        

        // Check if the image file was uploaded
        if ($files) {
            
            foreach ($files as $file) {
                $fileNames[] = $file->getClientOriginalName(); 
            }
        
            //Echo the file names
            /*
            $fileNamesString = implode(', ', $fileNames); 
            echo $fileNamesString;
            */ 
        }

        // Check if the image name was provided 
        if (isset($data['image_name'])) 
        {
            $imagesNames = $data['image_name']; 
        
            if (is_string($imagesNames)) {
                $imagesNames = trim($imagesNames); 
               
                $imageNames = explode(',', $imagesNames); 
            } else {
               
                $imageNames = $imagesNames; 
            }
        } 
        else { $imageNames = []; }

        // Check if the default path exists, if not, create it
        if (!Storage::disk('public')->exists($this->path_defult)) 
        {
             Storage::disk('public')->makeDirectory($this->path_defult);
        }

        
        //delete old images
        if (count($imagesNamesNew) < count($imageNames) || count($imagesNamesNew)== 0) {

            
            $this->deleteOldImages($id, $imageNames, $imagesNamesNew);

        } 

        $product_images = Image_Product::where('product_id', $id)->orderBy('image_product_id', 'asc')->get();

        // Copy Images from the server
        $copy_image_name = [];
        $copy_image_path = [];
        $copy_image_proper_name = [];

       
        //Edit and update images
        for($i = 0; $i < count($imagesNamesNew); $i++)
        {
            if(isset($product_images[$i]))
            {
                
                if($product_images->isNotEmpty())
                {

                    //Main image 
                    if($product_images[$i]->image_proper_name != $imagesNamesNew[$i] && $i==0)
                    {
                        
                        $search_new_name = $product_images->where('image_proper_name', $imagesNamesNew[$i])->first();
                        
                        if (substr($imagesNamesNew[$i], -5) === '.webp') 
                        {
                            
                            $product_images[0]->update([
                                'image_proper_name' => $imagesNamesNew[0],
                                'path' => $table_path[$i],
                                'image_name' => $search_new_name->image_name
                            ]);   
                            echo "Zmieniono główne zdjecie" . $imagesNamesNew[0];
                        }
                        
                        else
                        {
                           //dd($product_images, $imagesNamesNew[0]);
                            // Create a new product using the validated data
                            $generateProperName = $this->generateProperName(). '.webp';
                            $path =asset('storage/' . $this->path_defult . $generateProperName); 
                            

                            $index_new_file = array_search($imagesNamesNew[$i], $fileNames);
                            
                            $size = $files[$index_new_file]->getSize();

                            if($size >1500000)
                            {
                                return $responseContent = json_encode(['success' => false,'message' => 'Plik jest za duży'], JSON_UNESCAPED_UNICODE,500);
                            }

                            // Convert the image to WebP format

                            $manager = ImageManager::gd();
                            $image = $manager->read($files[$index_new_file]);
                            $encoded_file =$image->toWebp(90);

                            // Save the image file to the server

                            Storage::disk('public')->put($this->path_defult . $generateProperName, $encoded_file);

                            
                            $product_images[0]->update([
                                'image_proper_name' => $generateProperName,
                                'path' => $path,
                                'image_name' => $fileNames[$index_new_file]
                            ]);

                            unset($fileNames[$index_new_file]);
                        
                        }
                            
                        dd("Zmieniono główne zdjecie");
                    }
                    else
                    {
                        

                        //Edit other images
                        
                        if($product_images[$i]->image_proper_name != $imagesNamesNew[$i])
                        {
                           
                           
                           
                            $search_new_name = $product_images->where('image_proper_name', $imagesNamesNew[$i])->first();  //Problem z "Attempt to read property \"image_proper_name\" on null" [Ostatni]
                            

                            if (substr($imagesNamesNew[$i], -5) === '.webp') 
                            {
                                $product_images[$i]->update([
                                    'image_proper_name' => $imagesNamesNew[$i],
                                    'path' => $table_path[$i],
                                    'image_name' => $search_new_name->image_name
                                    
                                ]);
                                
                            }
                            else
                            {
                                // Create a new product using the validated data
                                $generateProperName = $this->generateProperName(). '.webp';
                                $path =asset('storage/' . $this->path_defult . $generateProperName); 
                                
                                $index_new_file = array_search($imagesNamesNew[$i], $fileNames);
                                
                                $size = $files[$index_new_file]->getSize();

                                if($size >1500000)
                                {
                                    return $responseContent = json_encode(['success' => false,'message' => 'Plik jest za duży'], JSON_UNESCAPED_UNICODE,500);
                                }

                                // Convert the image to WebP format

                                $manager = ImageManager::gd();
                                $image = $manager->read($files[$index_new_file]);
                                $encoded_file =$image->toWebp(90);

                                // Save the image file to the server

                                Storage::disk('public')->put($this->path_defult . $generateProperName, $encoded_file);

                                
                                $product_images[$i]->update([
                                    'image_proper_name' => $generateProperName,
                                    'path' => $path,
                                    'image_name' => $fileNames[$index_new_file]
                                ]);

                                unset($fileNames[$index_new_file]);
                            
                            }
                                
                        }

                        
                    }
                }
            }
        }





    

        ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
        // Add images
        
        if (!is_null($files) && is_array($files)) {
            foreach ($files as $file)
            {
                if(count($fileNames)!=0)
                {
                    $size = $file->getSize();

                    if($size > 1500000)
                    {
                        return json_encode(['success' => false, 'message' => 'Plik jest za duży'], JSON_UNESCAPED_UNICODE, 500);
                    }
                    
                    // Tworzenie nowego produktu za pomocą zweryfikowanych danych
                    $generateProperName = $this->generateProperName() . '.webp';
                    $path = asset('storage/' . $this->path_defult . $generateProperName);

                    $table_image_name[] = $generateProperName;
                    $table_path[] = $path;

                    // Konwersja obrazu na format WebP
                    $manager = ImageManager::gd();
                    $image = $manager->read($file);
                    $encoded_file = $image->toWebp(90);

                    // Zapisz plik obrazu na serwerze
                    Storage::disk('public')->put($this->path_defult . $generateProperName, $encoded_file);

                    Image_Product::create([
                        'product_id' => $id,
                        'image_name' => $file->getClientOriginalName(),
                        'path' => $path,
                        'image_proper_name' => $generateProperName, // Generowanie poprawnej nazwy
                    ]);
                }
            }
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


    function deleteOldImages($productId, $imageNames, $imagesNamesNew)
    {
        
        // Find the images to delete
        $imagesToDelete = array_diff($imageNames, $imagesNamesNew);
        $product_images = Image_Product::where('product_id', $productId)->orderBy('image_product_id', 'asc')->get();
        
        // Delete the old images
        if($imagesToDelete!=null)
        {
            foreach ($imagesToDelete as $imageToDelete) {

                $image = $product_images->where('image_proper_name', $imageToDelete)->first();
                
                if ($image) 
                {
                    // Delete the image from the database
                    $image->delete();
                    
                    $product_images = $product_images->reject(function ($prodImage) use ($image) {
                        return $prodImage->image_product_id === $image->image_product_id;
                    });
                    dd("działa");
                    echo "Usunięto [".$image->image_product_id."] stare zdjecie: ". $image->image_proper_name;

                    // Delete the image from the server
                    $path = $this->path_defult . $image->image_proper_name;
                    Storage::disk('public')->delete($path);
                }
            }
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


    public function count_all_product_by_seller_id(SellerIDRequest $request)
    {
        
        $data = $request->validated();
        $seller_id = $data['seller_id'];
        $count = Product::where('seller_id', $seller_id)->count();
        return response()->json(['success' => true, 'count' => $count]);

    }


    


    

    
}