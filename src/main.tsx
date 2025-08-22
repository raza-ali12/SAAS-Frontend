import App from './App.tsx'
import './index.css'

const root = document.getElementById('root')
if (root) {
  root.innerHTML = `
    <div class="min-h-screen bg-gray-50">
      <div class="container mx-auto px-4 py-8">
        <h1 class="text-4xl font-bold text-center text-gray-900 mb-8">
          SaaS Invoice Platform
        </h1>
        <div class="max-w-md mx-auto bg-white rounded-lg shadow-md p-6">
          <h2 class="text-2xl font-semibold text-center mb-4">
            Welcome to the SaaS Invoice Platform
          </h2>
          <p class="text-gray-600 text-center mb-6">
            A complete solution for managing invoices, subscriptions, and payments.
          </p>
          <div class="space-y-4">
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 class="font-semibold text-blue-900">Demo Accounts</h3>
              <p class="text-sm text-blue-700 mt-1">
                Admin: admin@example.com / Admin123!
              </p>
              <p class="text-sm text-blue-700">
                Customer: customer@example.com / Customer123!
              </p>
            </div>
            <div class="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 class="font-semibold text-green-900">Features</h3>
              <ul class="text-sm text-green-700 mt-1 space-y-1">
                <li>• JWT Authentication with RBAC</li>
                <li>• Product & Plan Management</li>
                <li>• Subscription Management</li>
                <li>• Invoice Generation & PDF Export</li>
                <li>• Payment Processing (Dummy Provider)</li>
                <li>• Admin Dashboard</li>
              </ul>
            </div>
            <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 class="font-semibold text-yellow-900">Quick Start</h3>
              <p class="text-sm text-yellow-700 mt-1">
                Run <code class="bg-yellow-100 px-1 rounded">make up</code> to start all services.
                Then visit the API docs at <code class="bg-yellow-100 px-1 rounded">http://localhost:8000/api/docs</code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
} 