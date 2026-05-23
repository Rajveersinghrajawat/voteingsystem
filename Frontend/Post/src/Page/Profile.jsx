import React, { useState } from 'react'

export default function Profile({ Data }) {
    const [activeTab, setActiveTab] = useState('overview')


    const orders = [
        { id: '#ORD001', date: 'Dec 20, 2024', total: '$129.99', status: 'Delivered' },
        { id: '#ORD002', date: 'Dec 15, 2024', total: '$89.50', status: 'Delivered' },
        { id: '#ORD003', date: 'Dec 10, 2024', total: '$249.99', status: 'In Transit' },
    ]

    const addresses = [
        { id: 1, type: 'Home', address: '123 Main St, San Francisco, CA 94105' },
        { id: 2, type: 'Work', address: '456 Tech Ave, San Francisco, CA 94109' },
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Profile Header */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
                    {/* Cover Background */}
                    <div className="h-32 sm:h-48 bg-gradient-to-r from-blue-500 to-purple-600"></div>

                    {/* Profile Info */}
                    <div className="px-4 sm:px-6 lg:px-8 pb-6">
                        <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-5 -mt-16 sm:-mt-24">

                            {/* Data Details */}
                            <div className="mt-4 sm:mt-0 sm:pb-2 flex-grow">
                                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                                    <div>
                                        <h1 className="text-2xl sm:text-3xl font-bold text-white-900">{Data.UserName}</h1>
                                        <p className="text-white-500 mt-1">{Data.bio}</p>
                                        <div className="mt-3 space-y-1 text-sm text-white-600">
                                            <p>📧 {Data.UserEmail}</p>
                                            <p>📱 {Data.UserPhone}</p>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2 sm:gap-3">
                                        <button className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm">
                                            Edit Profile
                                        </button>
                                        <button className="px-4 sm:px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium text-sm">
                                            Settings
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mt-8 sm:mt-6">
                            <div className="text-center p-4 bg-blue-50 rounded-lg">
                                <p className="text-2xl sm:text-3xl font-bold text-blue-600">{Data.orders}</p>
                                <p className="text-xs sm:text-sm text-gray-600 mt-1">Total Orders</p>
                            </div>
                            <div className="text-center p-4 bg-purple-50 rounded-lg">
                                <p className="text-2xl sm:text-3xl font-bold text-purple-600">{Data.favorites}</p>
                                <p className="text-xs sm:text-sm text-gray-600 mt-1">Favorites</p>
                            </div>
                            <div className="text-center p-4 bg-pink-50 rounded-lg">
                                <p className="text-2xl sm:text-3xl font-bold text-pink-600">{Data.reviews}</p>
                                <p className="text-xs sm:text-sm text-gray-600 mt-1">Reviews</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs Navigation */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
                    <div className="border-b border-gray-200">
                        <div className="flex flex-wrap">
                            {['overview', 'post', 'addresses', 'settings'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setActiveTab(tab)}
                                    className={`px-4 sm:px-6 py-3 sm:py-4 font-medium text-sm capitalize transition ${activeTab === tab
                                            ? 'border-b-2 border-blue-600 text-blue-600'
                                            : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Tab Content */}
                    <div className="p-4 sm:p-6 lg:p-8">
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">Account Information</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Name</p>
                                            <p className="text-sm sm:text-base font-medium text-gray-900 mt-1">{Data.UserName}</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Email</p>
                                            <p className="text-sm sm:text-base font-medium text-gray-900 mt-1">{Data.UserEmail}</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Phone</p>
                                            <p className="text-sm sm:text-base font-medium text-gray-900 mt-1">{Data.UserPhone}</p>
                                        </div>
                                        <div className="bg-gray-50 p-4 rounded-lg">
                                            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wide">Member Since</p>
                                            <p className="text-sm sm:text-base font-medium text-gray-900 mt-1">
                                                {new Date(Data.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Orders Tab */}
                        {activeTab === 'orders' && (
                            <div>
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-4">Recent post</h3>
                                <div className="overflow-x-auto">
                                    <table className="min-w-full text-sm">
                                        <thead>
                                            <tr className="border-b border-gray-200">
                                                <th className="px-4 py-3 text-left font-medium text-gray-700">Order ID</th>
                                                <th className="px-4 py-3 text-left font-medium text-gray-700">Date</th>
                                                <th className="px-4 py-3 text-left font-medium text-gray-700">Total</th>
                                                <th className="px-4 py-3 text-left font-medium text-gray-700">Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {orders.map((order) => (
                                                <tr key={order.id} className="border-b border-gray-100 hover:bg-gray-50">
                                                    <td className="px-4 py-3 font-medium text-blue-600">{order.id}</td>
                                                    <td className="px-4 py-3 text-gray-600">{order.date}</td>
                                                    <td className="px-4 py-3 font-medium text-gray-900">{order.total}</td>
                                                    <td className="px-4 py-3">
                                                        <span
                                                            className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${order.status === 'Delivered'
                                                                    ? 'bg-green-100 text-green-700'
                                                                    : 'bg-blue-100 text-blue-700'
                                                                }`}
                                                        >
                                                            {order.status}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* Addresses Tab */}
                        {activeTab === 'addresses' && (
                            <div>
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg sm:text-xl font-semibold text-gray-900">Saved Addresses</h3>
                                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium text-sm">
                                        + Add Address
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {addresses.map((addr) => (
                                        <div key={addr.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
                                            <div className="flex justify-between items-start mb-2">
                                                <h4 className="font-semibold text-gray-900">{addr.type}</h4>
                                                <div className="space-x-2">
                                                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">Edit</button>
                                                    <button className="text-red-600 hover:text-red-700 text-sm font-medium">Delete</button>
                                                </div>
                                            </div>
                                            <p className="text-gray-600 text-sm">{addr.address}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Settings Tab */}
                        {activeTab === 'settings' && (
                            <div className="space-y-6">
                                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">Settings</h3>

                                <div className="space-y-4">
                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-gray-900">Email Notifications</p>
                                            <p className="text-sm text-gray-600 mt-1">Receive email updates on orders and promotions</p>
                                        </div>
                                        <input type="checkbox" defaultChecked className="h-5 w-5 text-blue-600 rounded" />
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-gray-900">SMS Notifications</p>
                                            <p className="text-sm text-gray-600 mt-1">Get text messages for important updates</p>
                                        </div>
                                        <input type="checkbox" defaultChecked className="h-5 w-5 text-blue-600 rounded" />
                                    </div>

                                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div>
                                            <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                                            <p className="text-sm text-gray-600 mt-1">Add extra security to your account</p>
                                        </div>
                                        <input type="checkbox" className="h-5 w-5 text-blue-600 rounded" />
                                    </div>
                                </div>

                                <div className="border-t border-gray-200 pt-6">
                                    <button className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-medium text-sm">
                                        Sign Out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
