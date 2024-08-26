<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Messages_Archive extends Model
{
    public $timestamps = false; 
 

    protected $table = 'messages_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['message_id','Chat_id','Sender_id','Reciver_id','contents','date_time_of_send','attachment_id','archive_date'];
      
}
