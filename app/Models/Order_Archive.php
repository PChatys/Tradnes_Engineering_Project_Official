<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order_Archive extends Model
{
    public $timestamps = false; 
 

    protected $table = 'orders_archive'; 
     
    
    protected $primaryKey = 'order_archive_id'; 
     
     
    protected $fillable = ['order_id','payment_id','total','status','payment_type','archive_date']; 
     

    use HasFactory;



    
    // Relational mapping

        //Relational one to many

        public function payment() 
        {
            return $this->belongsTo(Payment::class, 'payment_id', 'payment_id');
        }
        
        public function ordered_products_archive() 
        {
            return $this->hasMany(Ordered_Product_Archive::class, 'order_id',  'order_id');
        }

        //Relational many to many

        public function product_archive() 
        {
            return $this->belongsToMany(Product_Archive::class, 'ordered_products_archive', 'order_id', 'product_id')->withPivot('quantity','price','buying_date');
        }
}
