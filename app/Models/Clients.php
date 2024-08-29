<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Clients extends Model
{

public $timestamps = false; 
 

protected $table = 'clients'; 
 

protected $primaryKey = 'id'; 
 
 
protected $fillable = ['user_id','name','surname','street','house_number','apartment_number','city','zip_code','company_id','phone_number']; 
 


    use HasFactory;
// Relational mapping
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }   
}
