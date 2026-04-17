<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Tema extends Model
{

    protected $fillable = [
        'temanev'

    ];
    protected $table = 'temak'; 

    public function szavak() {
        return $this->hasMany(Szavak::class, 'temaId');
    }
}
