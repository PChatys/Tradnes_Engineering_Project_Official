<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Message;

class Chat extends Model
{
    public $timestamps = false; 
 

protected $table = 'chat'; 
 

protected $primaryKey = 'id'; 
 
 
 
    use HasFactory;


    // Relational mapping

    public function messages()
    {
        return $this->hasOne(Message::class, 'chat_id');
    }
}
