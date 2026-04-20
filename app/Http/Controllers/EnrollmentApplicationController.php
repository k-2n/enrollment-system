<?php

namespace App\Http\Controllers;

use App\Http\Requests\EnrollmentRequest;
use App\Mail\EnrollmentSubmitted;
use App\Mail\NewEnrollmentAlert;
use App\Models\Child;
use App\Models\Enrollment;
use App\Models\ParentModel;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Mail;

class EnrollmentApplicationController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function __invoke(EnrollmentRequest $request)
    {
        $data = $request->validated();

        DB::beginTransaction();

        try {
            // Record parent info
            $parent = ParentModel::create([
                'full_name' => $data['parent']['full_name'],
                'email' => $data['parent']['email'],
                'contact_number' => $data['parent']['contact_number'],
            ]);

            // Record child info
            $child = Child::create([
                'first_name' => $data['child']['first_name'],
                'middle_name' => $data['child']['middle_name'],
                'last_name' => $data['child']['last_name'] ,
                'suffix' => $data['child']['suffix'],
                'birthdate' => $data['child']['birthdate'],
            ]);

            // Record enrollment info
            $enrollment = Enrollment::create([
                'parent_id' => $parent->id,
                'child_id' => $child->id,
                'application_number' => $this->getUniqueApplicationNumber(),
                'relationship' => $data['child']['relationship'],
            ]);
        } catch (\Exception $e) {
            DB::rollBack();

            return response()->json([
                'message' => 'Failed to create enrollment',
                'error' => $e->getMessage(),
            ], 500);
        }

        // Commit the transaction
        DB::commit();

        // Queue and send emails
        Mail::to($parent->email)->send(new EnrollmentSubmitted($enrollment));

        $staffEmails = User::where('role', 'staff')->pluck('email')->toArray();
        
        foreach ($staffEmails as $recipient) {
            Mail::to($recipient)->send(new NewEnrollmentAlert($enrollment));
        }

        return response()->json([
            'message' => 'Enrollment created successfully!',
            'application_number' => $enrollment->application_number,
        ], 201);
    }

    private function getUniqueApplicationNumber()
    {
        for ($i = 0; $i < 5; $i++) {
            $applicationNumber = $this->generateApplicationNumber();
            
            if (!$this->isApplicationNumberExists($applicationNumber)) {
                return $applicationNumber;
            }
        }

        throw new \Exception('Failed to generate unique application number');
    }

    /**
     * Generate application number for enrollment
     * Format: APP-YYMMDD-XXXXXX
     * Where:
     *  - APP is the prefix
     *  - YYMMDD is the current date
     *  - XXXXXX is a random 6-digit number
     */
    private function generateApplicationNumber()
    {   
        $prefix = 'APP';
        $datePart = date('ymd');
        $randomPart = str_pad(mt_rand(1, 999999), 6, '0', STR_PAD_LEFT);

        $applicationNumber = "{$prefix}-{$datePart}-{$randomPart}";

        return $applicationNumber;
    }

    private function isApplicationNumberExists($applicationNumber)
    {
        return Enrollment::where('application_number', $applicationNumber)->exists();
    }
}
