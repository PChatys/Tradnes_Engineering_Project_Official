<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\User_Archive;
use App\Models\Image_products_archive;



class Product_Archive extends Model
{
    public $timestamps = true; 
 

    protected $table = 'products_archive'; 
     
    
    protected $primaryKey = 'product_archive_id'; 
     
     
    protected $fillable = ['user_id','product_id','name','description','price','condition','category_name','company_name','created_at','updated_at'];
      

    use HasFactory;




    // Relational mapping

        //Relation one to many
        
        public function user_archive() 
        {
            return $this->belongsTo(User_Archive::class, 'user_id', 'user_id');
        }

        public function image_product_archive() 
        {
            return $this->hasMany(Image_product_archive::class, 'product_id' , 'product_id');
        }

        public function ordered_product_archive() 
        {
            return $this->hasMany(Ordered_product_archive::class, 'product_id', 'product_id');
        }

        //Relation many to many

        public function order_archive() 
        {
            return $this->belongsToMany(Order_Archive::class, 'ordered_products_archive', 'product_id', 'order_id')->withPivot('quantity','price','buying_date');
        }
}
