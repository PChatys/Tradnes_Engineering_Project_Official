<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product_Archive extends Model
{
    public $timestamps = true; 
 

    protected $table = 'products_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['user_id','product_id','name','description','price','condition','category_name','created_at','updated_at'];
      
    use HasFactory;
}
