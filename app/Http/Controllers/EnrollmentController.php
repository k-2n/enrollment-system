<?php

namespace App\Http\Controllers;

use App\Models\Enrollment;
use App\Models\EnrollmentStatus;
use Illuminate\Http\Request;

class EnrollmentController extends Controller
{
    public function index()
    {
        $enrollments = Enrollment::with(['child', 'parent', 'status'])
            ->latest()
            ->paginate(10);

        // Transform the data to match the frontend
        $enrollments->getCollection()->transform(function ($enrollment) {
            return [
                'id' => $enrollment->id,
                'application_number' => $enrollment->application_number,
                'child' => [
                    'full_name' => $enrollment->child->full_name,
                    'date_of_birth' => $enrollment->child->birthdate,
                ],
                'parent' => [
                    'full_name' => $enrollment->parent->full_name,
                    'contact_number' => $enrollment->parent->contact_number,
                    'email' => $enrollment->parent->email,
                    'relationship' => $enrollment->relationship,
                ],
                'status' => $enrollment->status->name,
                'created_at' => $enrollment->created_at,
                'updated_at' => $enrollment->updated_at,
            ];
        });

        return response()->json($enrollments);
    }

    public function approve(Enrollment $enrollment)
    {
        $enrollment->load('status');

        if ($enrollment->status->name !== "Pending") {
            return response()->json([
                'message' => 'Action cannot be performed',
            ], 422);
        }

        $enrollment->updateStatus('Approved');

        return response()->json([
            'message' => 'Enrollment approved successfully',
        ]);
    }

    public function reject(Enrollment $enrollment)
    {
        $enrollment->load('status');

        if ($enrollment->status->name !== "Pending") {
            return response()->json([
                'message' => 'Action cannot be performed',
            ], 422);
        }

        $enrollment->updateStatus('Rejected');

        return response()->json([
            'message' => 'Enrollment rejected successfully',
        ]);
    }
}
