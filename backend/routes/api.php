<?php

use App\Http\Controllers\SzavakController;
use App\Http\Controllers\TemaController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');


Route::get('/szavak', [SzavakController::class,'index']);
Route::get('/szavak/{id}', [SzavakController::class,'show']);
Route::post('/szavak', [SzavakController::class,'store']);
Route::delete('/szavak/{id}', [SzavakController::class,'destroy']);

Route::get('/temak', [TemaController::class,'index']);
Route::get('/temak/{id}', [TemaController::class,'show']);
Route::post('/temak', [TemaController::class,'store']);
Route::delete('/temak/{id}', [TemaController::class,'destroy']);


