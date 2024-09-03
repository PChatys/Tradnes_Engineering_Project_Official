<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Products extends Model
{  public $timestamps = true; 
 

    protected $table = 'products'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['seller_id','name','description','price','quantity','condition','category_id','created_at','updated_at'];
    
    use HasFactory;
    
         // Relational mapping
        public function category() //s
        {
            return $this->belongsTo(Categories::class, 'category_id');
        }
        public function image_products() //s
        {
            return $this->hasMany(Image_products::class, 'product_id');
        }
        public function product_rating() //s
        {
            return $this->hasMany(Product_rating::class, 'product_id');
        }

        public function seller() //s
        {
            return $this->belongsTo(Sellers::class, 'seller_id');
        }

        public function list_order_items() //s
        {
            return $this->hasMany(List_order_items::class, 'product_id');
        }


        //Relation many to many
        public function user() //s
        {
            return $this->belongsToMany(User::class, 'product_rating', 'product_id', 'user_id')->withPivot('content','rating','created_at','updated_at');
        }

        public function details_order() //s
        {
            return $this->belongsToMany(Details_order::class, 'list_order_items', 'product_id', 'order_id')->withPivot('quantity','price','created_at','updated_at');
        }
}
