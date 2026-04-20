<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Enrollment extends Model
{
    protected $fillable = [
        'parent_id',
        'child_id',
        'status_id',
        'application_number',
        'relationship',
    ];

    public function parent()
    {
        return $this->hasOne(ParentModel::class, 'id', 'parent_id');
    }

    public function child()
    {
        return $this->hasOne(Child::class, 'id', 'child_id');
    }

    public function status()
    {
        return $this->hasOne(EnrollmentStatus::class, 'id', 'status_id');
    }

    public function updateStatus(string $status)
    {
        $statusId = EnrollmentStatus::where('name', $status)->first()->id;

        if ($statusId === null) {
            throw new \Exception('Invalid status: ' . $status);
        }

        $this->status_id = $statusId;
        $this->save();
    }
}
