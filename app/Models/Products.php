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

}
