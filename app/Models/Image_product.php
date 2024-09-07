<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Image_product extends Model
{
    public $timestamps = false; 
 

    protected $table = 'image_products'; 
     
    
    protected $primaryKey = 'image_product_id'; 
     
     
    protected $fillable = ['image_name','path','image_proper_name','product_id'];  
     
     
    use HasFactory;




    // Relational mapping

    public function product() 
    {
        return $this->belongsTo(Product::class, 'product_id' , 'product_id');
    }
}
