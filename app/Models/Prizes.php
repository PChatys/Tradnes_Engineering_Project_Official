<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Prizes extends Model
{
    public $timestamps = false; 
 

    protected $table = 'prizes'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['seller_id','min_points','type_discount','discount','name','start_date','end_date'];  
    use HasFactory;

    public function seller() //s
    {
        return $this->belongsTo(Sellers::class, 'seller_id');
    }
    
    public function prizes_used() //s
    {
        return $this->hasMany(Prizes_Used ::class, 'prize_id');
    }

    //Relation many to many

    public function clients() //s
    {
        return $this->belongsToMany(Clients::class, 'prizes_used', 'prize_id', 'clients_id')->withPivot('used_date');
    }
    
}
