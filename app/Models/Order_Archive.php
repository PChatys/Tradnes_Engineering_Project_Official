<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order_Archive extends Model
{
    public $timestamps = false; 
 

    protected $table = 'orders_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['order_id','payment_id','total','status','payment_type','archive_date']; 
     
    use HasFactory;

    public function paymaents()
    {
        return $this->belongsTo(Payments::class, 'payment_id');
    }
    public function ordered_products_archive()
    {
        return $this->hasMany(Ordered_Products_Archive::class, 'order_id');
    }
}
