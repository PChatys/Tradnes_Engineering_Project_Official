<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Attachments extends Model
{
    public $timestamps = false; 
 

    protected $table = 'attachments'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['name','proper_name','path'];  
   
    use HasFactory;

    public function  attachments_message() //s
    {
        return $this->hasOne(Message::class, 'attachment_id', 'id');
    }
}
