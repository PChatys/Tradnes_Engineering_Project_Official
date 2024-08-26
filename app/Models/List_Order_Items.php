<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class List_Order_Items extends Model
{
    public $timestamps = true; 
 

    protected $table = 'list_order_items'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['order_id','product_id','quantity','price','created_at','updated_at'];
    
      
    use HasFactory;
}

