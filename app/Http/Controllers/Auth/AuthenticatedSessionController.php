<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
{
    // Autentykacja użytkownika
    $request->authenticate();

    // Pobranie aktualnie zalogowanego użytkownika
    $user = Auth::user();

    // Sprawdzenie, czy użytkownik jest zablokowany
    if ($user->is_blocked) {
        // Wylogowanie użytkownika
        Auth::logout();

        // Zwrócenie komunikatu o błędzie
        return redirect()->route('login')->withErrors([
            'email' => 'Twoje konto zostało zablokowane. Skontaktuj się z administratorem.'
        ]);
    }

    // Regeneracja sesji po pomyślnym zalogowaniu
    $request->session()->regenerate();

    // Przekierowanie na stronę docelową
    return redirect()->intended(route('dashboard', absolute: false));
}

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
