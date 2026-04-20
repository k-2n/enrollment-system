<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\EnrollmentApplicationController;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);
Route::get('/user', [AuthController::class, 'user'])->middleware('auth:sanctum');
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

Route::post('/enroll', EnrollmentApplicationController::class);
