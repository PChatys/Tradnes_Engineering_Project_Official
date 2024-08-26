<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Details_Order extends Model
{
    public $timestamps = true; 
 

    protected $table = 'details_order'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['user_id','total','delivery_type','payment_id','order_status','created_at','updated_at'];
      
    use HasFactory;
}
