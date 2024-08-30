<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Points extends Model
{   public $timestamps = false; 
 

    protected $table = 'points'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['client_id','seller_id','points']; 
    use HasFactory;

    public function clients()
    {
        return $this->belongsTo(Clients::class, 'client_id');
    }

    public function sellers()
    {
        return $this->belongsTo(Sellers::class, 'seller_id');
    }
}
