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

    //Relation one to many
    public function user() //s
    {
        return $this->belongsTo(User::class, 'user_id');
    }
    public function company() //s
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

    public function points() //s
    {
        return $this->hasMany(Points::class, 'client_id');
    }

    public function prizes_used() //s
    {
        return $this->hasMany(Prizes_Used::class, 'clients_id');
    }

    //Relation many to many
    public function seller() //s
    {
        return $this->belongsToMany(Sellers::class ,'points','client_id','seller_id' )->withPivot('points');
    } 
    public function prizes() //s
    {
        return $this->belongsToMany(Prizes::class, 'prizes_used', 'clients_id', 'prize_id')->withPivot('used_date');
    }  

}
