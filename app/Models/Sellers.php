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
     public function company() //s
     {
         return $this->belongsTo(Company::class, 'company_id');
     }

     public function user() //s
     {
         return $this->belongsTo(User::class, 'user_id');
     }
     public function points() //s
     {
         return $this->hasMany(Points::class, 'seller_id');
     }
    public function prizes() //s
    {
        return $this->hasMany(Prizes::class, 'seller_id');
    }

    public function products() //s
    {
        return $this->hasMany(Products::class, 'seller_id');
    }

    public function seller_rating() //s
    {
        return $this->hasMany(Seller_rating::class, 'seller_id');
    }

    public function conditions_for_awarding_points() //s
    {
        return $this->hasMany(Conditions_for_awarding_points::class, 'seller_id');
    }

    //Relation many to many
    
    public function clients() //s
    {
        return $this->belongsToMany(Clients::class, 'points', 'seller_id', 'client_id')->withPivot('points');
    }

    

    public function user_to_many() //s
    {
        return $this->belongsToMany(User::class, 'sellers_rating', 'seller_id', 'user_id')->withPivot('rating','content','created_at','updated_at');
    }

     

}
