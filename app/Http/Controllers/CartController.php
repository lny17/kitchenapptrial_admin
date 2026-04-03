<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $cart = null;
        $subtotal = 0;
        $shipping = 0;
        $total = 0;

        if ($user) {
            $cart = Cart::with('items.product.category')->where('user_id', $user->id)->first();
        } else {
            $sessionId = session()->getId();
            $cart = Cart::with('items.product.category')->where('session_id', $sessionId)->first();
        }

        // If cart doesn't exist, return empty cart
        if (!$cart) {
            $cart = (object) ['items' => collect([])];
        }

        $subtotal = $cart->items->sum(function($item) {
            return $item->price * $item->quantity;
        });
        $shipping = $subtotal > 0 ? round($subtotal * 0.15) : 0;
        $total = $subtotal + $shipping;

        return inertia('Cart/Index', [
            'cart' => $cart,
            'subtotal' => $subtotal,
            'shipping' => $shipping,
            'total' => $total,
        ]);
    }

    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $product = Product::findOrFail($request->product_id);

        if ($product->stock < $request->quantity) {
            return back()->with('error', 'Insufficient stock!');
        }

        $cart = $this->getCart();

        $cartItem = $cart->items()->where('product_id', $request->product_id)->first();

        if ($cartItem) {
            $cartItem->update([
                'quantity' => $cartItem->quantity + $request->quantity,
            ]);
        } else {
            $cart->items()->create([
                'product_id' => $request->product_id,
                'quantity' => $request->quantity,
                'price' => $product->price,
            ]);
        }

        // Get updated cart count
        $cartCount = $cart->items()->sum('quantity');

        // Return response with cart count for event dispatch
        return back()->with([
            'success' => 'Product added to cart!',
            'cartCount' => $cartCount
        ]);
    }

    public function update(Request $request, CartItem $cartItem)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $product = $cartItem->product;

        if ($product->stock < $request->quantity) {
            return back()->with('error', 'Insufficient stock!');
        }

        $cartItem->update(['quantity' => $request->quantity]);

        // Get updated cart count
        $cart = $cartItem->cart;
        $cartCount = $cart->items()->sum('quantity');

        return back()->with([
            'success' => 'Cart updated!',
            'cartCount' => $cartCount
        ]);
    }

    public function remove(CartItem $cartItem)
    {
        $cart = $cartItem->cart;
        $cartItem->delete();

        // Get updated cart count
        $cartCount = $cart->items()->sum('quantity');

        return back()->with([
            'success' => 'Item removed from cart!',
            'cartCount' => $cartCount
        ]);
    }

    public function clear()
    {
        $cart = $this->getCart();
        $cart->items()->delete();

        return back()->with([
            'success' => 'Cart cleared!',
            'cartCount' => 0
        ]);
    }

    private function getCart()
    {
        if (Auth::check()) {
            // For logged-in users, find or create cart by user_id
            $cart = Cart::where('user_id', Auth::id())->first();

            if ($cart) {
                return $cart;
            }

            return Cart::create([
                'user_id' => Auth::id(),
            ]);
        }

        // For guests, use session_id
        $sessionId = session()->getId();
        $cart = Cart::where('session_id', $sessionId)->first();

        if ($cart) {
            return $cart;
        }

        return Cart::create([
            'session_id' => $sessionId,
        ]);
    }
}
