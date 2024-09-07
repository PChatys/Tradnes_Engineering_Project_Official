<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Categorie extends Model
{
    public $timestamps = false; 
 

    protected $table = 'categories'; 
     
    
    protected $primaryKey = 'category_id'; 
     
     
    protected $fillable = ['name'];  
     
     
    use HasFactory;



    
    // Relational mapping
    
    public function product() 
    {
        return $this->hasMany(Product::class, 'category_id' , 'category_id');
    }
}
