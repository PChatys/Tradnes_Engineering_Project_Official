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
    public function product_rating()
    {
        return $this->hasMany(Product_Rating::class, 'user_id');
    }
    public function client()
    {
        return $this->hasOne(Clients::class, 'user_id');
    }

    public function seller()
    {
        return $this->hasOne(Sellers::class, 'user_id');
    }
    public function seller_rating()
    {
        return $this->hasMany(Seller_Rating::class, 'user_id');
    }
    
    public function shopping_session()
    {
        return $this->hasMany(Shopping_Session::class, 'user_id');
    }

    public function employee()
    {
        return $this->hasOne(Employees::class, 'user_id');
    }


    public function detail_order()
    {
        return $this->hasMany(Details_Order::class, 'user_id');
    }

    public function message_sender()
    {
        return $this->hasMany(Message::class, 'sender_id');
    }

    public function message_reciver()
    {
        return $this->hasMany(Message::class, 'reciver_id');
    }
    
    

}
