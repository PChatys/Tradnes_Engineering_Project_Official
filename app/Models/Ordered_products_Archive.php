<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ordered_products_Archive extends Model
{
    public $timestamps = false; 
 

    protected $table = 'ordered_products_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['order_id','product_id','quantity','price','date_buying'];  //Sprawdzic czy jest ok 
     
     
        use HasFactory;
}
