<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Image_Company extends Model
{
    public $timestamps = false; 
 

protected $table = 'image_company'; 
 

protected $primaryKey = 'id'; 
 
 
protected $fillable = ['source','company_id']; 
 
    use HasFactory;

    public function company() //s
    {
        return $this->belongsTo(Company::class, 'company_id');
    }

}
