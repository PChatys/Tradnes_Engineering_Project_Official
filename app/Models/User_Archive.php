<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class User_Archive extends Model
{
    public $timestamps = true; 
 

    protected $table = 'users_archive'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['user_id','email','phone_number','name_surname','street','house_number','apartment_number','city','zip-code','type_account','NIP','created_at','updated_at'];
     
     
     
        use HasFactory;

        // Relationship with Messages_Archive

        public function messages_archive_sender() //s
        {
            return $this->hasMany(Messages_Archive::class, 'sender_id', 'user_id');
        }

        public function messages_archive_reciver() //s
        {
            return $this->hasMany(Messages_Archive::class, 'reciver_id', 'user_id');
        }

        public function product_archive() //s
        {
            return $this->hasMany(Product_Archive::class, 'user_id', 'user_id');
        }
}
