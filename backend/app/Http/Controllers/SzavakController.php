<?php

namespace App\Http\Controllers;

use App\Models\Szavak;
use Illuminate\Http\Request;

class SzavakController extends Controller
{
    public function index() {
        return Szavak::with('tema')->get();
    }

    public function store(Request $request) {
        $validated = $request->validate([
            'angol' => 'required|string|max:255',
            'magyar' => 'required|string|max:255',
            'temaId' => 'required|exits|temak,id'
        ]);


        $szo = Szavak::create($validated);
        return response()->json($szo,201);
    }

    public function destroy($id) {
        $szo = Szavak::find($id);
        if(!$szo) {
            return response()->json(['message' => 'Nincsen ilyen id-val rendelkező szó', 404]);
        }
        $szo->delete();
        return response()->json(['message' => 'Szó törölve']);
    }
}
