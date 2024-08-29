<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Sellers extends Model
{
    public $timestamps = false; 
 

    protected $table = 'sellers'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['user_id','company_id','name','surname','phone_number']; 
    
    use HasFactory;

     // Relational mapping
     public function company()
     {
         return $this->belongsTo(Company::class, 'company_id');
     }

     public function user()
     {
         return $this->belongsTo(User::class, 'user_id');
     }
}
