<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Seller_Rating extends Model
{
    protected $table = 'sellers_rating'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['seller_id','user_id','rating','content','created_at','updated_at'];
    
    use HasFactory;

    public function user() //s
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function seller() //s
    {
        return $this->belongsTo(Sellers::class, 'seller_id');
    }
}
