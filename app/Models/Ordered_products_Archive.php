<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ordered_products_Archive extends Model
{
    public $timestamps = false; 
 

    protected $table = 'ordered_products_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['order_id','product_id','quantity','price','buying_date'];  //Sprawdzic czy jest ok 
     
     
        use HasFactory;

        // Relational mapping
        public function order_archive() //s
        {
            return $this->belongsTo(Order_Archive::class, 'order_id');
        }

        public function product_archive() //s
        {
            return $this->belongsTo(Product_Archive::class, 'product_id');
        }

        
}
