<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Shopping_session extends Model
{
    public $timestamps = true; 
 

    protected $table = 'shopping_session'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['user_id','created_at','updated_at'];  //Sprawdzic czy jest ok 
     
     
        use HasFactory;

        // Relational mapping
        public function user() //s
        {
            return $this->belongsTo(User::class, 'user_id');
        }

        public function basket() //s
        {
            return $this->hasMany(Basket::class, 'session_id');
        }
}
