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
     
     
    protected $fillable = ['product_id','user_id','conntet','rating'];
      
    use HasFactory;

    // Relational mappin
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function product()
    {
        return $this->belongsTo(Products::class, 'product_id');
    }
   
}
