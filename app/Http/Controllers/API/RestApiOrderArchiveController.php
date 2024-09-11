<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Http\Requests\OrderArchiveRequest;
use App\Models\Order_Archive;
use Illuminate\Http\Request;
use App\Models\Detail_Order;
use App\Models\List_Order_Items;
use App\Models\Ordered_Product_Archive;
use App\Models\Product;
use App\Models\Shipping_Address_Archive;
use App\Models\Product_Archive;
use App\Models\Image_Product_Archive;
use App\Models\Image_Archive;
use App\Models\Seller;
use App\Models\User;
use App\Models\Image_Product;
use App\Models\Product_Rating;
use Illuminate\Support\Facades\Log;


class RestApiOrderArchiveController extends Controller
{

    protected $images_archive = [];
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(OrderArchiveRequest $request)
    {
        $data = $request->validated();  

        $order = Detail_Order::find($data['order_id']);
        if(!$order)
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Brak zamówienia w bazie danych!'], JSON_UNESCAPED_UNICODE,404);
        }

        // Search for the address in the archive

        $search_address  = Shipping_Address_Archive::where('name',$order->name)->where('surname',$order->surname)->
        where('phone_number',$order->phone_number)->where('street',$order->street)->where('house_number',$order->house_number)->
        where('city',$order->city)->where('zip_code',$order->zip_code);
        
        if(isset($order->apartment_number) && $order->apartment_number != null)
        {
            $search_address->where('apartment_number',$order->apartment_number);
        }

        if(isset($order->name_company) && $order->name_company != null)
        {
            $search_address->where('name_company',$order->name_company);
        }
        
        $address = $search_address->first();



        //Create a new address in the archive if it does not exist
        if(!$address)
        {
            $address = new Shipping_Address_Archive();
            $address->name = $order->name;
            $address->surname = $order->surname;
            $address->phone_number = $order->phone_number;
            $address->street = $order->street;
            $address->house_number = $order->house_number;
            $address->city = $order->city;
            $address->zip_code = $order->zip_code;
            $address->apartment_number = $order->apartment_number ?? null ;
            $address->name_company = $order->name_company ?? null ;
            $address->save();
            
        }



        //Create a new order in the archive
        if(Order_Archive::where('order_id',$data['order_id'])->first())
        {
            return $responseContent = json_encode(['success' => false,'message' => 'Zamówienie już istnieje w archiwum!'], JSON_UNESCAPED_UNICODE,400);
        }

        $order_archive = new Order_Archive();
        $order_archive->order_id = $data['order_id'];
        $order_archive->address_id = $address->address_id;
        $order_archive->payment_id = $order->payment_id;
        $order_archive->total = $order->total;
        $order_archive->status = $order->order_status;
        $order_archive->archive_date = now();
        $order_archive->save();


        //Save ordered products in the archive
        $items_order = List_Order_Items::where('order_id',$data['order_id'])->get();


        foreach( $items_order as $items)
        {   
            $this->archive_product($items->product->product_id);
            
            $ordered_items = new Ordered_Product_Archive();
            $ordered_items->product_archive_id = $this->search_archive_product($items);
            $ordered_items->order_id = $data['order_id'];
            $ordered_items->quantity = $items->quantity;
            $ordered_items->price = $items->price;
            $ordered_items->buying_date = $items->created_at->toDateTimeString();
            //dd($ordered_items);
            $ordered_items->save();
            Log::info('Zarchiwizowano produkt o id: '.$items->product->product_id.' w zamówieniu o id: '.$data['order_id']);
        }

        return $responseContent = json_encode(['success' => true,'message' => 'Zamówienie zostało '.$data['order_id'].' zarchiwizowane!'], JSON_UNESCAPED_UNICODE,200);
    
    }


    public function archive_product(int $product_id)
    {

        // Archive user
                
        $archive_user_Controller = new RestApiMessageArchiveController();
        $archive_user_Controller->archive_users(Seller::find(Product::find($product_id)->seller_id)->user_id);

        $product = Product::with('seller','category','seller.company')->find($product_id);
        $product_image_find = Image_Product::where('product_id',$product_id)->get();



        $product_archive = Product_Archive::with('image_archive')
        ->whereRaw('LOWER(REPLACE(TRIM(description), \' \', \'\')) = ?', [strtolower(preg_replace('/\s+/', '', $product->description))])
        ->whereRaw('LOWER(REPLACE(TRIM(name), \' \', \'\')) = ?', [strtolower(preg_replace('/\s+/', '', $product->name))])
        ->whereRaw('price = ?', [trim($product->price)])
        ->whereRaw('LOWER(TRIM(condition)) = ?', [strtolower(trim($product->condition))])
        ->whereRaw('LOWER(TRIM(category_name)) = ?', [strtolower(trim($product->category->name))])
        ->whereRaw('LOWER(TRIM(company_name)) = ?', [strtolower(trim($product->seller->company->name))])->get();
       
       
        if ($product_archive->isNotEmpty() && isset($product_image_find) && $product_image_find != null) 
        {

            $images_product = $product_image_find;
            $find = false;

            foreach ($product_archive as $archive) 
            {
                
                foreach ($archive->image_archive as $archive_image) 
                {
                    // Search for the same image in the archive
                    
                    foreach ($images_product as $image) 
                    {   
                        if ($image->image_proper_name == $archive_image->image_proper_name) 
                        {
                            $find = true;
                            break ; 
                            
                             
                        }
                        else if($image->image_proper_name != $archive_image->image_proper_name)
                        {
                            $find = false;
                            
                        }
                    }
                    if(!$find)
                    {
                        dd("różne zdjęcia");  // Usunąc kometarz
                        break;
                    }
   
                }
                
            }
        
            if (!$find) 
            {
                $product_archive = null;
            }
            
        }
        


        if( !$product_archive)
        {
            
            //Create a new product in the archive
            $product_archive = new Product_Archive();
            
            $product_archive->user_id = $product->seller->user_id;
            $product_archive->product_id = $product->product_id;
            $product_archive->name = $product->name;
            $product_archive->description = $product->description;
            $product_archive->price = $product->price;
            $product_archive->condition = $product->condition;
            $product_archive->category_name = $product->category->name;
            $product_archive->company_name = $product->seller->company->name;
            $product_archive->save();
            

            if(isset($product->image_product) && $product->image_product != null)
            {
                $images = $product->image_product;

                foreach($images as $image)
                {
                    $search_image = Image_Archive::where('image_proper_name',$image->image_proper_name)->first();
                    if(!$search_image)
                    {

                        //Create a new image in the archive
                        $new_image = new Image_Archive();
                        $new_image->image_proper_name = $image->image_proper_name;
                        $new_image->path = $image->path;
                        $new_image->created_at = now();
                        $new_image->save();

                        //Create a new image in the archive product image 
                        $image_product_archive = new Image_Product_Archive();
                        $image_product_archive->product_archive_id = $product_archive->product_archive_id;
                        $image_product_archive->image_proper_name = $new_image->image_proper_name;
                        $image_product_archive->created_at = now();
                        $image_product_archive->save();

                    }
                    else
                    {
                        
                        //Create a new image in the archive product image 
                        $image_product_archive = new Image_Product_Archive();
                        $image_product_archive->product_archive_id = $product_archive->product_archive_id;
                        $image_product_archive->image_proper_name = $search_image->image_proper_name;
                        $image_product_archive->created_at = now();
                        $image_product_archive->save();

                    }
                }

            }
        }

        
       
        

    }


    public function search_archive_product(List_Order_Items $product)
    {

        $product_archive = Product_Archive::where('product_id', $product->product_id)
            ->where('price', $product->price / $product->quantity)
            ->where('created_at', '<=', $product->created_at->toDateTimeString())
            ->orderBy('created_at', 'desc')
            ->first();

        if(!$product_archive)
        {
            $product_archive = Product_Archive::where('product_id', $product->product_id)
            ->where('price', $product->price / $product->quantity)
            ->where('created_at', '>=', $product->created_at->toDateTimeString())
            ->orderBy('created_at', 'asc')
            ->first(); 
        }
            
        if (!$product_archive) 
        {
            dd("null key");
            return null;
        }

        return $product_archive->product_archive_id;
    }

    /**
     * Display the specified resource.
     */
    public function show(Order_Archive $order_Archive)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Order_Archive $order_Archive)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Order_Archive $order_Archive)
    {
        //
    }
}
