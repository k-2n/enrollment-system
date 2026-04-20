<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\EnrollmentApplicationController;
use App\Http\Controllers\EnrollmentController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);
Route::get('/user', [AuthController::class, 'user'])->middleware('auth:sanctum');
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::post('/enroll', EnrollmentApplicationController::class);

Route::get('/enrollments', [EnrollmentController::class, 'index'])->middleware('auth:sanctum');
Route::patch('/enrollments/{enrollment}/approve', [EnrollmentController::class, 'approve'])->middleware('auth:sanctum');
Route::patch('/enrollments/{enrollment}/reject', [EnrollmentController::class, 'reject'])->middleware('auth:sanctum');

Route::get('/enrollments/export', [EnrollmentController::class, 'export'])->middleware('auth:sanctum');