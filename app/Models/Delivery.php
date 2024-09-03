<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Delivery extends Model
{
    public $timestamps = false; 
 

    protected $table = 'delivery'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['order_id','user_id'];
      
    use HasFactory;

    public function detail_order()
    {
        return $this->belongsTo(Details_Order::class, 'order_id'); //s
    }

}
