<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Attachments_Archive extends Model
{
    public $timestamps = false; 
 

    protected $table = 'attachments_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['attachment_id','name','proper_name','path','archive_date'];
      
    use HasFactory;

    // Relationship with Messages_Archive

    public function messages_archive() //s
    {
        return $this->hasOne(Messages_Archive::class, 'attachment_id', 'attachment_id');
    }



}
