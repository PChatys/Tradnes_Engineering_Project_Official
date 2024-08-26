<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payments extends Model
{
    public $timestamps = false; 
 

    protected $table = 'payments'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['payment_type','company','status'];
      
    use HasFactory;
}
