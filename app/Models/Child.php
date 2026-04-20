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

    public function getFullNameAttribute()
    {
        $fullName = "{$this->first_name} ";

        if ($this->middle_name) {
            $fullName .= "{$this->middle_name} ";
        }

        if ($this->last_name) {
            $fullName .= "{$this->last_name}";
        }

        if ($this->suffix) {
            $fullName .= " {$this->suffix}";
        }

        return $fullName;
    }

    public function enrollment()
    {
        return $this->hasOne(Enrollment::class);
    }

    public function parent()
    {
        return $this->belongsToMany(
            ParentModel::class,      
            'enrollments',      
            'child_id',        
            'parent_id'          
        );
    }

}
