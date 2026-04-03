<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;
use Inertia\Inertia;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $orders = Order::with('user', 'items')
            ->when($request->status, function($query, $status) {
                $query->where('status', $status);
            })
            ->when($request->search, function($query, $search) {
                $query->where('order_number', 'like', "%{$search}%")
                    ->orWhereHas('user', function($q) use ($search) {
                        $q->where('name', 'like', "%{$search}%")
                          ->orWhere('email', 'like', "%{$search}%");
                    });
            })
            ->orderBy('created_at', 'desc')
            ->paginate(10)
            ->withQueryString();

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
            'filters' => $request->only(['status', 'search']),
            'statuses' => ['pending', 'processing', 'paid', 'shipped', 'delivered', 'cancelled'],
        ]);
    }

    public function show(Order $order)
    {
        $order->load('user', 'items.product', 'payment');

        return Inertia::render('Admin/Orders/Show', [
            'order' => $order,
        ]);
    }

    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,processing,paid,shipped,delivered,cancelled',
        ]);

        $oldStatus = $order->status;
        $order->update(['status' => $request->status]);

        // If status changed to paid, update payment status
        if ($request->status === 'paid' && $order->payment) {
            $order->payment->update(['status' => 'completed']);
        }

        // If order is cancelled, restore stock
        if ($request->status === 'cancelled' && $oldStatus !== 'cancelled') {
            foreach ($order->items as $item) {
                $item->product->increment('stock', $item->quantity);
            }
        }

        return back()->with('success', 'Order status updated successfully!');
    }

    public function updatePayment(Request $request, Order $order)
    {
        $request->validate([
            'payment_status' => 'required|in:pending,paid,failed',
            'reference_number' => 'nullable|string',
        ]);

        $order->update(['payment_status' => $request->payment_status]);

        if ($order->payment) {
            $order->payment->update([
                'status' => $request->payment_status,
                'reference_number' => $request->reference_number,
            ]);
        }

        return back()->with('success', 'Payment status updated successfully!');
    }
}
