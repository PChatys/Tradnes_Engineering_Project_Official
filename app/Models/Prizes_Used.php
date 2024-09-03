<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Prizes_Used extends Model
{
    public $timestamps = false; 
 

    protected $table = 'prizes_used'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['clients_id','used_date','prize_id'];
    use HasFactory;

    public function clients() //s
    {
        return $this->belongsTo(Clients::class, 'clients_id');
    }

    public function prizes() //s
    {
        return $this->belongsTo(Prizes::class, 'prize_id');
    }

    


}
