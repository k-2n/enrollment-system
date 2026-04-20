<?php

namespace App\Http\Controllers;

use App\Exports\EnrollmentsExport;
use App\Models\Enrollment;
use Illuminate\Support\Carbon;
use Maatwebsite\Excel\Facades\Excel;

class EnrollmentController extends Controller
{
    public function index()
    {
        $enrollments = Enrollment::with(['child', 'parent', 'status'])
            ->latest('created_at')
            ->paginate(10);

        // Transform the data to match the frontend
        $enrollments->getCollection()->transform(function ($enrollment) {
            return [
                'id' => $enrollment->id,
                'application_number' => $enrollment->application_number,
                'child' => [
                    'full_name' => $enrollment->child->full_name,
                    'date_of_birth' => Carbon::parse($enrollment->child->birthdate)->format('M j, Y'),
                ],
                'parent' => [
                    'full_name' => $enrollment->parent->full_name,
                    'contact_number' => $enrollment->parent->contact_number,
                    'email' => $enrollment->parent->email,
                ],
                'relationship' => $enrollment->relationship,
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

    public function export()
    {
        return Excel::download(new EnrollmentsExport, 'enrollments_' . now()->format('Y-m-d') . '.xlsx');
    }
}
