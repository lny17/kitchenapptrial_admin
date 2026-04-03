<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CheckoutController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $cart = null;
        $subtotal = 0;
        $shipping = 0;
        $total = 0;

        // Check if this is a buy now request FIRST
        $isBuyNow = request()->has('buy_now');

        if ($isBuyNow) {
            $buyNowCart = session()->get('buy_now_cart');

            if ($buyNowCart) {
                $cartData = json_decode($buyNowCart, true);

                // Calculate totals from buy now data
                $subtotal = session()->get('buy_now_subtotal', 0);
                $shipping = session()->get('buy_now_shipping', 0);
                $total = session()->get('buy_now_total', 0);

                return inertia('Checkout/Index', [
                    'cart' => ['items' => $cartData['items']],
                    'subtotal' => $subtotal,
                    'shipping' => $shipping,
                    'total' => $total,
                    'isBuyNow' => true,
                ]);
            }
        }

        // If not buy now, get cart from database
        if ($user) {
            $cart = Cart::with('items.product.category')->where('user_id', $user->id)->first();
        } else {
            $sessionId = session()->getId();
            $cart = Cart::with('items.product.category')->where('session_id', $sessionId)->first();
        }

        // If cart doesn't exist, return empty cart with items as empty array
        if (!$cart) {
            return inertia('Checkout/Index', [
                'cart' => ['items' => []],
                'subtotal' => 0,
                'shipping' => 0,
                'total' => 0,
                'isBuyNow' => false,
            ]);
        }

        // Convert cart items to array format for frontend
        $cartItems = $cart->items->map(function($item) {
            return [
                'id' => $item->id,
                'product_id' => $item->product_id,
                'quantity' => $item->quantity,
                'price' => $item->price,
                'product' => [
                    'id' => $item->product->id,
                    'name' => $item->product->name,
                    'main_image' => $item->product->main_image,
                    'category' => $item->product->category ? $item->product->category->name : null,
                ]
            ];
        });

        $subtotal = $cart->items->sum(function($item) {
            return $item->price * $item->quantity;
        });
        $shipping = $subtotal > 0 ? round($subtotal * 0.15) : 0;
        $total = $subtotal + $shipping;

        return inertia('Checkout/Index', [
            'cart' => ['items' => $cartItems],
            'subtotal' => $subtotal,
            'shipping' => $shipping,
            'total' => $total,
            'isBuyNow' => false,
        ]);
    }

    public function store(Request $request)
    {
        $isBuyNow = $request->has('buy_now') || session()->has('buy_now_cart');

        $validationRules = [
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'address' => 'required|string|max:255',
            'city' => 'required|string|max:100',
            'postal_code' => 'nullable|string|max:20',
            'payment_method' => 'required|in:cod,bank_transfer,ewallet',
            'notes' => 'nullable|string',
        ];

        $request->validate($validationRules);

        $user = Auth::user();

        DB::beginTransaction();

        try {
            // Get cart items from request (frontend is sending cart_items)
            $cartItems = $request->cart_items;
            $subtotal = $request->subtotal;
            $shipping = $request->shipping;
            $total = $request->total;

            // Create order
            $order = Order::create([
                'user_id' => $user ? $user->id : null,
                'order_number' => 'ORD-' . strtoupper(uniqid()),
                'status' => 'pending',
                'payment_method' => $request->payment_method,
                'payment_status' => 'pending',
                'subtotal' => $subtotal,
                'shipping_fee' => $shipping,
                'tax' => 0,
                'total' => $total,
                'shipping_full_name' => $request->full_name,
                'shipping_email' => $request->email,
                'shipping_phone' => $request->phone,
                'shipping_address' => $request->address,
                'shipping_city' => $request->city,
                'shipping_barangay' => '',
                'shipping_zip' => $request->postal_code,
                'notes' => $request->notes,
            ]);

            // Create order items
            foreach ($cartItems as $cartItem) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $cartItem['product_id'],
                    'product_name' => $cartItem['product']['name'],
                    'price' => $cartItem['price'],
                    'quantity' => $cartItem['quantity'],
                    'total' => $cartItem['price'] * $cartItem['quantity'],
                ]);

                // Update product stock
                $product = \App\Models\Product::find($cartItem['product_id']);
                if ($product) {
                    $product->stock -= $cartItem['quantity'];
                    $product->save();
                }
            }

            // ONLY clear the cart from database if NOT buy now
            if (!$isBuyNow) {
                if ($user) {
                    $cart = Cart::where('user_id', $user->id)->first();
                    if ($cart) {
                        $cart->items()->delete();
                        $cart->delete();
                    }
                } else {
                    $sessionId = session()->getId();
                    $cart = Cart::where('session_id', $sessionId)->first();
                    if ($cart) {
                        $cart->items()->delete();
                        $cart->delete();
                    }
                }
            }

            // Clear buy now session data
            session()->forget('buy_now_cart');
            session()->forget('buy_now_subtotal');
            session()->forget('buy_now_shipping');
            session()->forget('buy_now_total');

            DB::commit();

            // Redirect to order confirmation page
            return redirect()->to('/orders/' . $order->id);

        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Failed to place order. Please try again. ' . $e->getMessage());
        }
    }
}
