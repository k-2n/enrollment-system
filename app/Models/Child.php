<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Child extends Model
{
    protected $fillable = [
        'first_name',
        'middle_name',
        'last_name',
        'suffix',
        'birthdate',
        'student_id',
    ];

    protected $updated_at = false;

    public function enrollment()
    {
        return $this->hasOne(Enrollment::class);
    }

    public function parent()
    {
        return $this->belongsToMany(
            ParentModel::class,       // The related model
            'enrollments',      // The pivot table name
            'child_id',        // Foreign key on pivot table for Parent
            'parent_id'          // Foreign key on pivot table for Child
        );
    }

}
