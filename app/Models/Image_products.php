<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Image_products extends Model
{
    public $timestamps = false; 
 

    protected $table = 'image_products'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['image_name','path','image_proper_name','product_id'];  //Sprawdzic czy jest ok 
     
     
        use HasFactory;

        // Relational mapping
        public function products() //s
        {
            return $this->belongsTo(Products::class, 'product_id');
        }
}
