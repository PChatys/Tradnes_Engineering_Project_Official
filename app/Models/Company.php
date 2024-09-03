<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    public $timestamps = false; 
 

protected $table = 'company'; 
 

protected $primaryKey = 'id'; 
 
 
protected $fillable = ['name','street','house_number','local_number','city','zip_code','NIP']; 

 
    use HasFactory;

     // Relational mapping
     public function sellers() //s
     {
         return $this->hasOne(Sellers::class, 'company_id');
     }

     public function clients() //s
     {
         return $this->hasOne(Clients::class, 'company_id');
     }

     public function image_company() //s
     {
         return $this->hasMany(Image_Company::class, 'company_id');
     }
}
