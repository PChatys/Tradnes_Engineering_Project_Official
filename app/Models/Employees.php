<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Employees extends Model
{
    public $timestamps = false; 
    protected $table = 'employess'; 
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['user_id','name','surname','street','house_number','apartment_number','city','zip-code','phone_number'];
    use HasFactory;

    public function user() //s
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}
