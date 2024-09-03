<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Products;
use App\Models\User;



class Product_Rating extends Model
{
    public $timestamps = true; // Disables automatic management of created_at and updated_at
 

    protected $table = 'product_rating'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['product_id','user_id','content','rating'];
      
    use HasFactory;

    // Relational mappin
    public function user() //s
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function product() //s
    {
        return $this->belongsTo(Products::class, 'product_id');
    }
   
}
