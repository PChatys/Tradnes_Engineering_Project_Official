<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Delivery extends Model
{
    public $timestamps = false; 
 

    protected $table = 'deliveries'; 
     
    
    protected $primaryKey = 'delivery_id'; 
     
     
    protected $fillable = ['order_id','user_id'];
      

    use HasFactory;



    
    // Relational mapping   

    public function detail_order()
    {
        return $this->belongsTo(Detail_Order::class, 'order_id' , 'order_id'); 
    }

}
