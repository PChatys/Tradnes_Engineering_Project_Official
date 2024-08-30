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
        public function category()
        {
            return $this->belongsTo(Categories::class, 'category_id');
        }
        public function image_products()
        {
            return $this->hasMany(Image_products::class, 'product_id');
        }
        public function product_rating()
        {
            return $this->hasMany(Product_rating::class, 'product_id');
        }

        public function seller()
        {
            return $this->belongsTo(Sellers::class, 'seller_id');
        }

        public function list_order_items()
        {
            return $this->hasMany(List_order_items::class, 'product_id');
        }

}
