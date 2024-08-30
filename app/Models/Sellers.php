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
     public function points()
     {
         return $this->hasMany(Points::class, 'seller_id');
     }
    public function prizes()
    {
        return $this->hasMany(Prizes::class, 'seller_id');
    }
    public function prizes_used()
    {
        return $this->hasMany(Prizes_Used::class, 'seller_id');
    }

    public function products()
    {
        return $this->hasMany(Products::class, 'seller_id');
    }

    public function seller_rating()
    {
        return $this->hasMany(Seller_rating::class, 'seller_id');
    }

     

}
