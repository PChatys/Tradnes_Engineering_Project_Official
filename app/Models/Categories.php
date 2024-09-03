<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Categories extends Model
{
    public $timestamps = false; 
 

    protected $table = 'categories'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['name'];  
     
     
        use HasFactory;

        // Relational mapping
        public function products() //s
        {
            return $this->hasMany(Products::class, 'category_id');
        }
}
