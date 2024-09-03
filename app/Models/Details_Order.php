<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Details_Order extends Model
{
    public $timestamps = true; 
 

    protected $table = 'details_order'; 
     
    
    protected $primaryKey = 'id'; 
     
     
    protected $fillable = ['user_id','total','delivery_type','payment_id','order_status','created_at','updated_at'];
      
    use HasFactory;

    public function user()
    {
        return $this->belongsTo(User::class, 'user_id'); //s
    }

    public function payment() //s
    {
        return $this->belongsTo(Payments::class, 'payment_id');
    }

    public function list_oreder_items() //s
    {
        return $this->hasMany(List_Order_Items::class, 'order_id');
    }

    public function delivery() //s
    {
        return $this->hasMany(Delivery::class, 'order_id'); 
    }

    //Relation many to many
    public function product() //s
    {
        return $this->belongsToMany(Products::class, 'list_order_items', 'order_id', 'product_id')->withPivot('quantity','price','created_at','updated_at');
    }
}
