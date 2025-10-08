"use client"
import { useState } from "react"
import {
  Coffee,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  User,
  Clock,
  CheckCircle,
  Users,
  Lock,
  Eye,
  EyeOff,
  X,
} from "lucide-react"

const CafeManagementSystem = () => {
  const [view, setView] = useState("client")
  const [isServerAuthenticated, setIsServerAuthenticated] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loginError, setLoginError] = useState("")

  const [menuItems] = useState([
    {
      id: 1,
      name: "Espresso",
      price: 69,
      category: "Coffee",
      image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400",
    },
    {
      id: 2,
      name: "Cappuccino",
      price: 79,
      category: "Coffee",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400",
    },
    {
      id: 3,
      name: "Latte",
      price: 99,
      category: "Coffee",
      image: "https://www.nescafe.com/in/sites/default/files/2023-04/RecipeHero_CaramelLatte_1066x1066.jpg",
    },
    {
      id: 4,
      name: "Americano",
      price: 119,
      category: "Coffee",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=400",
    },
    {
      id: 5,
      name: "Mocha",
      price: 129,
      category: "Coffee",
      image: "https://images.unsplash.com/photo-1607681034540-2c46cc71896d?w=400",
    },
    {
      id: 6,
      name: "Cold Coffee",
      price: 49,
      category: "Cold Drinks",
      image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400",
    },
    {
      id: 7,
      name: "Iced Tea",
      price: 79,
      category: "Cold Drinks",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400",
    },
    {
      id: 8,
      name: "Smoothie",
      price: 99,
      category: "Cold Drinks",
      image: "https://www.eatingwell.com/thmb/TBp6lbiwoYPhRP4N__4sROiUDhA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/mixed-berry-breakfast-smoothie-7959466-1x1-e0ad2304222e49508cda7b73b21de921.jpg",
    },
    {
      id: 9,
      name: "Croissant",
      price: 79,
      category: "Bakery",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
    },
    {
      id: 10,
      name: "Sandwich",
      price: 79,
      category: "Food",
      image: "https://www.watermelon.org/wp-content/uploads/2023/02/Sandwich_2023.jpg",
    },
    {
      id: 11,
      name: "Pasta",
      price: 79,
      category: "Food",
      image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    },
    {
      id: 12,
      name: "Cake Slice",
      price: 49,
      category: "Bakery",
      image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    },
    {
      id: 13,
      name: "Samosa",
      price: 25,
      category: "Bakery",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYBaq4Tg743zKNnRi1c_eEdVoLRp9JreJefQ&s",
    },
    {
      id: 14,
      name: "Pizza",
      price: 99,
      category: "Food",
      image: "https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/RX_THUMBNAIL/IMAGES/VENDOR/2024/6/26/d112a6d7-d173-4ca7-a5ee-40f845719d18_841144.JPG",
    },
    {
      id: 15,
      name: "kachori",
      price: 25,
      category: "Bakery",
      image: "https://www.cookwithmanali.com/wp-content/uploads/2020/10/Raj-Kachori-Recipe-500x375.jpg",
    },
    {
      id: 16,
      name: "Burger",
      price: 49,
      category: "Food",
      image: "https://www.foodandwine.com/thmb/DI29Houjc_ccAtFKly0BbVsusHc=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/crispy-comte-cheesburgers-FT-RECIPE0921-6166c6552b7148e8a8561f7765ddf20b.jpg",
    },
  ])

  const [cart, setCart] = useState([])
  const [customerName, setCustomerName] = useState("")
  const [showPaymentScanner, setShowPaymentScanner] = useState(false)
  const [showBill, setShowBill] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("")
  const [orders, setOrders] = useState([])
  const [orderIdCounter, setOrderIdCounter] = useState(1)
  const [activeOrderId, setActiveOrderId] = useState<number | null>(null)
  const [selectedDate, setSelectedDate] = useState<string>("") // '' => show all

  // Helper: normalize to YYYY-MM-DD for day grouping
  const toDateKey = (ts: number) => {
    const d = new Date(ts)
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, "0")
    const day = String(d.getDate()).padStart(2, "0")
    return `${y}-${m}-${day}`
  }

  const handleServerLogin = () => {
    if (username === "kitkat" && password === "Palus@123") {
      setIsServerAuthenticated(true)
      setView("server")
      setLoginError("")
      setUsername("")
      setPassword("")
    } else {
      setLoginError("Invalid username or password")
    }
  }

  const handleServerLogout = () => {
    setIsServerAuthenticated(false)
    setView("client")
  }

  const switchToServer = () => {
    if (!isServerAuthenticated) {
      setView("login")
    } else {
      setView("server")
    }
  }

  const addToCart = (item) => {
    setCart((prev) => {
      const existingItem = prev.find((cartItem) => cartItem.id === item.id)
      if (existingItem) {
        return prev.map((cartItem) =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem,
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (id, change) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const handleCheckout = (method) => {
    if (cart.length === 0) {
      alert("Please add items to cart first!")
      return
    }
    if (!customerName.trim()) {
      alert("Please enter your name!")
      return
    }

    if (method === "online") {
      setPaymentMethod("online")
      setShowPaymentScanner(true)
    } else {
      completeOrder("cash")
    }
  }

  const completeOrder = (method) => {
    const now = Date.now()
    const displayTime = new Date(now).toLocaleString()
    const cartItems = [...cart]
    const cartTotal = calculateTotal()

    setOrders((prev) => {
      // If we have an active pending order, merge new items into it
      if (activeOrderId != null) {
        const idx = prev.findIndex((o) => o.id === activeOrderId)
        if (idx !== -1 && prev[idx].status === "pending") {
          const existing = prev[idx]
          // merge quantities item-wise
          const mergedMap = new Map()
          existing.items.forEach((it) => mergedMap.set(it.id, { ...it }))
          cartItems.forEach((it) => {
            if (mergedMap.has(it.id)) {
              const ex = mergedMap.get(it.id)
              mergedMap.set(it.id, { ...ex, quantity: ex.quantity + it.quantity })
            } else {
              mergedMap.set(it.id, { ...it })
            }
          })
          const mergedItems = Array.from(mergedMap.values())
          const mergedPayment =
            existing.paymentMethod === method ? existing.paymentMethod : `${existing.paymentMethod} + ${method}`
          const updated = {
            ...existing,
            items: mergedItems,
            total: existing.total + cartTotal,
            paymentMethod: mergedPayment,
            // keep original createdAt for day grouping, add updatedAt for info
            updatedAt: now,
          }
          const next = [...prev]
          next[idx] = updated
          return next
        }
      }
      // otherwise create a brand new order and set it as active
      const newOrder = {
        id: orderIdCounter,
        customerName: customerName.trim(),
        items: cartItems,
        total: cartTotal,
        paymentMethod: method,
        status: "pending",
        timestamp: displayTime, // for display
        createdAt: now, // for day grouping
      }
      setOrderIdCounter((prevId) => prevId + 1)
      return [...prev, newOrder]
    })

    setPaymentMethod(method)
    setShowPaymentScanner(false)
    setShowBill(true)
    setActiveOrderId(null)
  }

  const handleNewOrder = () => {
    setCart([])
    setCustomerName("")
    setShowBill(false)
    setShowPaymentScanner(false)
    setPaymentMethod("")
    setActiveOrderId(null)
  }

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus, statusChangedAt: Date.now() } : order,
      ),
    )
    if (newStatus === "completed" && activeOrderId === orderId) {
      setActiveOrderId(null)
    }
  }

  const cancelOrder = (orderId) => {
    if (typeof window !== "undefined" && window.confirm("Are you sure you want to cancel this order?")) {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: "cancelled", statusChangedAt: Date.now() } : order,
        ),
      )
      if (activeOrderId === orderId) {
        setActiveOrderId(null)
      }
    }
  }

  const categories = [...new Set(menuItems.map((item) => item.category))]

  if (view === "login") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md transform transition-all duration-500 hover:scale-105">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-amber-100 p-4 rounded-full">
                <Lock size={48} className="text-amber-700" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Server Login</h2>
            <p className="text-gray-600">Enter your credentials to access the dashboard</p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 transition-all"
                placeholder="Enter username"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-500 transition-all"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="bg-red-50 border-2 border-red-300 text-red-700 px-4 py-3 rounded-lg">{loginError}</div>
            )}

            <button
              onClick={handleServerLogin}
              className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition-all transform hover:scale-105"
            >
              Login
            </button>

            <button
              onClick={() => setView("client")}
              className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-all"
            >
              Back to Customer View
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (showPaymentScanner) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-8">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-2xl p-8 transform transition-all duration-500">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold text-amber-900 mb-2">💳 Online Payment</h1>
            <p className="text-gray-600">Scan the QR code to complete payment</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-blue-50 p-8 rounded-lg mb-6">
            <div className="bg-white p-6 rounded-lg shadow-lg max-w-sm mx-auto transform hover:scale-105 transition-transform">
              <img
                src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=upi://pay?pa=kitkat@upi&pn=KitKatCafe&am="
                alt="Payment QR Code"
                className="w-full h-auto rounded-lg"
              />
              <div className="text-center mt-4">
                <p className="text-sm text-gray-600 mb-2">Scan with any UPI app</p>
                <p className="text-lg font-bold text-gray-800">Google Pay • PhonePe • Paytm</p>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 p-6 rounded-lg mb-6 border-2 border-amber-200">
            <div className="text-center">
              <p className="text-gray-700 mb-2">Amount to Pay</p>
              <p className="text-4xl font-bold text-amber-900">₹{calculateTotal()}</p>
              <p className="text-sm text-gray-600 mt-2">Customer: {customerName}</p>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => completeOrder("online")}
              className="w-full bg-green-600 text-white py-4 rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 text-lg"
            >
              ✓ Payment Completed
            </button>
            <button
              onClick={() => setShowPaymentScanner(false)}
              className="w-full bg-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-400 transition-all"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (view === "client" && showBill) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100 p-8">
        <button
          onClick={switchToServer}
          className="mb-4 bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105"
        >
          Switch to Server View
        </button>
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-2xl p-8">
          <div className="text-center mb-6">
            <h1 className="text-4xl font-bold text-amber-900 mb-2">☕ KitKat Cafe</h1>
            <p className="text-gray-600">Thank you for your order!</p>
            <p className="text-lg font-semibold text-amber-800 mt-2">Customer: {customerName}</p>
          </div>

          <div className="border-t-2 border-b-2 border-dashed border-gray-300 py-6 mb-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Order Summary</h2>
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between mb-3 hover:bg-gray-50 p-2 rounded transition-colors">
                <span className="text-gray-700">
                  {item.name} x {item.quantity}
                </span>
                <span className="font-semibold text-gray-900">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-2xl font-bold border-t-2 pt-3">
              <span className="text-amber-900">Total:</span>
              <span className="text-amber-900">₹{calculateTotal()}</span>
            </div>
          </div>

          <div className="bg-amber-50 p-4 rounded-lg mb-6">
            <p className="text-center text-lg font-semibold text-amber-900">
              Payment Method: <span className="uppercase">{paymentMethod}</span>
            </p>
          </div>

          <div className="grid gap-3">
            <button
              onClick={handleNewOrder}
              className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition-all transform hover:scale-105 hover:shadow-md"
            >
              New Order
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (view === "client") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-100">
        <div className="bg-gradient-to-r from-amber-900 to-orange-800 text-white p-6 shadow-lg">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-4 transition-all animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center gap-3">
                <Coffee size={36} />
                <h1 className="text-3xl font-bold">☕ KitKat Cafe</h1>
              </div>
              <button
                onClick={switchToServer}
                className="bg-gray-700 px-4 py-2 rounded-lg hover:bg-gray-800 transition-all transform hover:scale-105 flex items-center gap-2"
                aria-label="Open server dashboard"
              >
                <Users size={20} />
                <span className="sr-only">Open server dashboard</span>
                <span className="not-sr-only">Server View</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 bg-amber-800 px-4 py-2 rounded-lg">
                <ShoppingCart size={24} />
                <span className="text-xl font-semibold">{cart.length} items</span>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-amber-900 mb-6">Menu</h2>

              {categories.map((category) => (
                <div key={category} className="mb-8">
                  <h3 className="text-xl font-semibold text-amber-800 mb-4 border-b-2 border-amber-200 pb-2">
                    {category}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {menuItems
                      .filter((item) => item.category === category)
                      .map((item) => (
                        <div
                          key={item.id}
                          className="border-2 border-amber-200 rounded-lg p-4 hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:border-amber-400 animate-in fade-in slide-in-from-bottom-2"
                        >
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-full h-40 object-cover rounded-lg mb-3"
                          />
                          <div className="flex justify-between items-center mb-2">
                            <h4 className="text-lg font-semibold text-gray-800">{item.name}</h4>
                            <span className="text-xl font-bold text-amber-700">₹{item.price}</span>
                          </div>
                          <button
                            onClick={() => addToCart(item)}
                            className="w-full bg-amber-600 text-white py-2 rounded-md hover:bg-amber-700 transition-all transform hover:scale-105 font-semibold"
                            aria-label={`Add ${item.name} to cart`}
                          >
                            Add to Cart
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="xl:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
              <h2 className="text-2xl font-bold text-amber-900 mb-6">Current Order</h2>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <User className="inline mr-2" size={18} />
                  Your Name *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 border-2 border-amber-200 rounded-lg focus:outline-none focus:border-amber-500 transition-all"
                />
              </div>

              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-8">Cart is empty</p>
              ) : (
                <>
                  <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="border-b border-gray-200 pb-4 hover:bg-gray-50 p-2 rounded transition-colors"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-semibold text-gray-800">{item.name}</h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700 transition-colors transform hover:scale-110"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition-all transform hover:scale-110"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="font-semibold text-lg">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="bg-gray-200 p-1 rounded hover:bg-gray-300 transition-all transform hover:scale-110"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <span className="font-bold text-amber-700">₹{item.price * item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t-2 border-gray-300 pt-4 mb-6">
                    <div className="flex justify-between text-xl font-bold">
                      <span className="text-amber-900">Total:</span>
                      <span className="text-amber-900">₹{calculateTotal()}</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <button
                      onClick={() => handleCheckout("online")}
                      className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105"
                    >
                      Pay Online
                    </button>
                    <button
                      onClick={() => handleCheckout("cash")}
                      className="w-full bg-amber-600 text-white py-3 rounded-lg font-semibold hover:bg-amber-700 transition-all transform hover:scale-105"
                    >
                      Pay Cash
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="bg-gradient-to-r from-gray-800 to-gray-900 text-white p-6 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col gap-4 md:flex-row md:items-center md:justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-3">
            <Coffee size={36} />
            <h1 className="text-3xl font-bold">☕ KitKat Cafe - Server Dashboard</h1>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex items-center gap-2 bg-gray-700/40 rounded-lg p-2">
              <label className="text-sm opacity-80" htmlFor="dayFilter">
                Day:
              </label>
              <input
                id="dayFilter"
                type="date"
                className="bg-transparent px-2 py-1 rounded-md border border-white/20 text-white"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
              />
              {selectedDate && (
                <button onClick={() => setSelectedDate("")} className="text-xs underline opacity-80 hover:opacity-100">
                  Clear
                </button>
              )}
            </div>
            <button
              onClick={() => setView("client")}
              className="bg-amber-600 px-4 py-2 rounded-lg hover:bg-amber-700 transition-all transform hover:scale-105 flex items-center gap-2"
              aria-label="Switch to customer view"
            >
              <ShoppingCart size={20} />
              Customer View
            </button>
            <button
              onClick={handleServerLogout}
              className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 flex items-center gap-2"
              aria-label="Logout from server"
            >
              <Lock size={20} />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">All Orders</h2>
            <div className="flex flex-wrap items-center gap-3">
              <div className="bg-yellow-100 px-4 py-2 rounded-lg transition-all transform hover:scale-105 hover:shadow-md">
                <span className="font-semibold text-yellow-800">
                  Pending:{" "}
                  {
                    (selectedDate
                      ? orders.filter((o) => {
                          const key =
                            typeof o.createdAt === "number"
                              ? toDateKey(o.createdAt)
                              : toDateKey(Date.parse(o.timestamp))
                          return key === selectedDate
                        })
                      : orders
                    ).filter((o) => o.status === "pending").length
                  }
                </span>
              </div>
              <div className="bg-green-100 px-4 py-2 rounded-lg transition-all transform hover:scale-105 hover:shadow-md">
                <span className="font-semibold text-green-800">
                  Completed:{" "}
                  {
                    (selectedDate
                      ? orders.filter((o) => {
                          const key =
                            typeof o.createdAt === "number"
                              ? toDateKey(o.createdAt)
                              : toDateKey(Date.parse(o.timestamp))
                          return key === selectedDate
                        })
                      : orders
                    ).filter((o) => o.status === "completed").length
                  }
                </span>
              </div>
              <div className="bg-red-100 px-4 py-2 rounded-lg transition-all transform hover:scale-105 hover:shadow-md">
                <span className="font-semibold text-red-800">
                  Cancelled:{" "}
                  {
                    (selectedDate
                      ? orders.filter((o) => {
                          const key =
                            typeof o.createdAt === "number"
                              ? toDateKey(o.createdAt)
                              : toDateKey(Date.parse(o.timestamp))
                          return key === selectedDate
                        })
                      : orders
                    ).filter((o) => o.status === "cancelled").length
                  }
                </span>
              </div>

              {selectedDate && (
                <div className="bg-indigo-100 px-4 py-2 rounded-lg transition-all transform hover:scale-105 hover:shadow-md">
                  <span className="font-semibold text-indigo-800">
                    Profit Day: ₹
                    {orders
                      .filter((o) => {
                        const key =
                          typeof o.createdAt === "number" ? toDateKey(o.createdAt) : toDateKey(Date.parse(o.timestamp))
                        return key === selectedDate && o.status === "completed"
                      })
                      .reduce((sum, o) => sum + (o.total || 0), 0)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {orders.length === 0 ? (
            <p className="text-gray-500 text-center py-12 text-lg">No orders yet</p>
          ) : (
            <div className="space-y-4">
              {(selectedDate
                ? orders.filter((o) => {
                    const key =
                      typeof o.createdAt === "number" ? toDateKey(o.createdAt) : toDateKey(Date.parse(o.timestamp))
                    return key === selectedDate
                  })
                : orders
              )
                .slice()
                .reverse()
                .map((order) => (
                  <div
                    key={order.id}
                    className={`border-2 rounded-lg p-6 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 hover:shadow-xl hover:-translate-y-0.5 ${
                      order.status === "pending"
                        ? "border-yellow-300 bg-yellow-50"
                        : order.status === "completed"
                          ? "border-green-300 bg-green-50"
                          : "border-red-300 bg-red-50"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">Order #{order.id}</h3>
                        <p className="text-lg font-semibold text-amber-700 flex items-center gap-2 mt-1">
                          <User size={18} />
                          {order.customerName}
                        </p>
                        <p className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                          <Clock size={16} />
                          {order.timestamp}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-800">₹{order.total}</p>
                        <p className="text-sm text-gray-600 uppercase font-semibold">{order.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="border-t border-gray-300 pt-4 mb-4">
                      <h4 className="font-semibold text-gray-700 mb-3">Items:</h4>
                      <div className="space-y-2">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-gray-700">
                            <span>
                              {item.name} x {item.quantity}
                            </span>
                            <span className="font-semibold">₹{item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4 border-t border-gray-300">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          order.status === "pending"
                            ? "bg-yellow-200 text-yellow-800"
                            : order.status === "completed"
                              ? "bg-green-200 text-green-800"
                              : "bg-red-200 text-red-800"
                        }`}
                      >
                        {order.status.toUpperCase()}
                      </span>
                      <div className="flex gap-2">
                        {order.status === "pending" && (
                          <button
                            onClick={() => updateOrderStatus(order.id, "completed")}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all transform hover:scale-105 flex items-center gap-2"
                            aria-label={`Mark order ${order.id} completed`}
                          >
                            <CheckCircle size={18} />
                            Mark as Completed
                          </button>
                        )}
                        {order.status === "pending" && (
                          <button
                            onClick={() => cancelOrder(order.id)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-all transform hover:scale-105 flex items-center gap-2"
                            aria-label={`Cancel order ${order.id}`}
                          >
                            <X size={18} />
                            Cancel Order
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CafeManagementSystem
