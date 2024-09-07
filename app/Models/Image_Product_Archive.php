<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Image_Product_Archive extends Model
{
    public $timestamps = true; 
 

    protected $table = 'image_products_archive'; 
    
    
    protected $primaryKey = 'image_product_id'; 
    
    
    protected $fillable = ['product_id','path','image_proper_name'];
    
    
    use HasFactory;



    
    // Relational mapping

    public function product_archive() 
    {
        return $this->belongsTo(Product_Archive::class, 'product_id' , 'product_archive_id');
    }
}
