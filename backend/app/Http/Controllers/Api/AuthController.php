<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(LoginRequest $request)
    {
        $credentials = $request->validated();

        if (!Auth::attempt($credentials)) {
            return response()->json([
               'success' => false,
               'message' => 'Credenciais inválidas'
            ]);
        }

        $user = Auth::user();

        $token = $user
            ->createToken('auth_token')
            ->plainTextToken;

        return response()->json([
            'success' => true,
            'message' => 'Entrou com sucesso',
            'token' => $token
        ]);
    }

    public function register(RegisterRequest $request) {
        $data = $request->validated();

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'birth_date' => $data['birth_date'],
            'password' => $data['password']
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Usuário criado com sucesso',
        ]);
    }

    public function me(Request $request) {
        return response()->json([
            'success' => true,
            'message' => 'Usuário logado',
            'data' => $request->user()
        ]);
    }

    public function logout(Request $request) {
        $request->user()
            ->currentAccessToken()
            ->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logout realizado com sucesso'
        ]);
    }
}
