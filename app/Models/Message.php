<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    public $timestamps = false; 
 

protected $table = 'messages'; 
 

protected $primaryKey = 'id'; 
 
 
protected $fillable = ['chat_id','sender_id','reciver_id','content','date_of_time_sender', 'attachment_id'];  //Sprawdzic czy jest ok 
 
 
    use HasFactory;
}
