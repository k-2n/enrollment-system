<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ParentModel extends Model
{
    protected $table = 'parents';

    protected $fillable = [
        'full_name',
        'email',
        'contact_number',
    ];

    protected $updated_at = false;

    public function enrollment()
    {
        return $this->hasOne(Enrollment::class, 'parent_id', 'id');
    }
    
}
