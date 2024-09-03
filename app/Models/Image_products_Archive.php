<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Image_products_Archive extends Model
{
    public $timestamps = true; 
 

    protected $table = 'image_products_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['product_id','path','image_proper_name'];
      
    use HasFactory;

    public function product_archive() //s
    {
        return $this->belongsTo(Product_Archive::class, 'product_id');
    }
}
