<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use App\Models\Product_Rating;
use App\Models\Seller_Rating;
use App\Models\Shopping_session;
use App\Models\Details_Order;
use App\Models\Message;


class User extends Authenticatable implements MustVerifyEmail
{
    use HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'email',
        'role',
        'status',
        'type',
        'password',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    // Relational mapping
    public function product_rating() //s
    {
        return $this->hasMany(Product_Rating::class, 'user_id');
    }
    public function client() //s
    {
        return $this->hasOne(Clients::class, 'user_id');
    }

    public function seller() //s
    {
        return $this->hasOne(Sellers::class, 'user_id');
    }
    public function seller_rating() //s
    {
        return $this->hasMany(Seller_Rating::class, 'user_id');
    }
    
    public function shopping_session() //s
    {
        return $this->hasOne(Shopping_Session::class, 'user_id');
    }

    public function employee() //s
    {
        return $this->hasOne(Employees::class, 'user_id');
    }


    public function detail_order() //s
    {
        return $this->hasMany(Details_Order::class, 'user_id');
    }

    public function message_sender() //s
    {
        return $this->hasMany(Message::class, 'sender_id');
    }

    public function message_reciver() //s
    {
        return $this->hasMany(Message::class, 'reciver_id');
    }
    

    //Relation many to many

    public function product() //s
    {
        return $this->belongsToMany(Products::class, 'product_rating', 'user_id', 'product_id')->withPivot('content','rating','created_at','updated_at');
    }
    
    public function seller_to_many() //s
    {
        return $this->belongsToMany(Sellers::class, 'sellers_rating', 'user_id', 'seller_id')->withPivot('rating','content','created_at','updated_at');
    }

}
