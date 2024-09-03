<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Basket extends Model
{
    public $timestamps = true; 
 

    protected $table = 'basket'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['session_id','created_at','updated_at','end_date_basket'];
      
    use HasFactory;
    public function content_basket() //s
    {
        return $this->hasMany(Content_Basket::class, 'basket_id');
    }

    public function shopping_session() //s
    {
        return $this->belongsTo(Shopping_session::class, 'session_id');
    }
}

