<?php

namespace App\Exports;

use App\Models\Enrollment;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithHeadings;

class EnrollmentsExport implements FromCollection, WithMapping, WithHeadings
{
    /**
    * @return \Illuminate\Support\Collection
    */
    public function collection()
    {
        return Enrollment::with(['child', 'parent', 'status'])->get();
    }

    public function map($enrollment): array
    {
        return [
            $enrollment->application_number,
            $enrollment->child['full_name'],
            $enrollment->child['date_of_birth'],
            $enrollment->parent['full_name'],
            $enrollment->parent['contact_number'],
            $enrollment->parent['email'],
            $enrollment->relationship,
            $enrollment->status->name,
        ];
    }

    public function headings(): array
    {
        return [
            'Application No.',
            'Name of Child',
            'Birthday',
            'Parent Name',
            'Contact Number',
            'Email Address',
            'Relationship',
            'Status',
        ];
    }
}
