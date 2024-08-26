<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Content_Basket extends Model
{
    public $timestamps = false; 
 

    protected $table = 'content_Basket'; 
     
    
    protected $primaryKey = 'ID'; 
     
     
    protected $fillable = ['basket_id','product_id','quantity','price'];
    use HasFactory;
}
