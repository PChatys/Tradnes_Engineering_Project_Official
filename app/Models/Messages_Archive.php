<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Messages_Archive extends Model
{
    public $timestamps = false; 
 

    protected $table = 'messages_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['message_id','chat_id','sender_id','reciver_id','contents','date_time_of_send','attachment_id','archive_date'];


    // Relationship with Attachments_Archive
    public function attachments_archive() //s
    {
        return $this->belongsTo(Attachments_Archive::class, 'attachment_id', 'attachment_id');
    }

    public function user_sender_archive() //s
    {
        return $this->belongsTo(User_Archive::class, 'sender_id', 'id');
    }

    public function user_reciver_archive() //s
    {
        return $this->belongsTo(User_Archive::class, 'reciver_id', 'id');
    }


      
}
