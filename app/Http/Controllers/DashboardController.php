<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();

        $orders = Order::where('user_id', $user->id)
            ->latest()
            ->get();

        $totalSpent = $orders->where('status', '!=', 'cancelled')->sum('total');
        $totalOrders = $orders->count();

        return Inertia::render('Dashboard', [
            'orders' => $orders,
            'totalSpent' => $totalSpent,
            'totalOrders' => $totalOrders,
        ]);
    }
}
