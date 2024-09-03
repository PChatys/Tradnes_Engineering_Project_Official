<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Conditions_for_awarding_points extends Model
{
    public $timestamps = false; 
 

    protected $table = 'conditions_for_awarding_points'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['seller_id','amount_divisor','points','start_date','end_date'];  
   
    use HasFactory;

    public function seller() //s
    {
        return $this->belongsTo(Sellers::class, 'seller_id');
    }
  
}

