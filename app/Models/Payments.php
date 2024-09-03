<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payments extends Model
{
    public $timestamps = false; 
 

    protected $table = 'payments'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['payment_type','company','status'];
      
    use HasFactory;

    public function details_order() //s
    {
        return $this->hasOne(Details_Order::class, 'payment_id');
    }

    public function order_archive() //s
    {
        return $this->hasMany(Order_Archive::class, 'payment_id');
    }
}
