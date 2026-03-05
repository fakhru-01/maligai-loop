import { createBrowserRouter } from 'react-router-dom';

// App Selector
import { AppSelector } from './pages/AppSelector';
import { DemoGuide } from './pages/DemoGuide';

// Customer App
import { SplashScreen } from './pages/customer/SplashScreen';
import { LanguageSelect } from './pages/customer/LanguageSelect';
import { CustomerLogin } from './pages/customer/CustomerLogin';
import { NameSetup, AddressSetup } from './pages/customer/Onboarding';
import { CustomerHome } from './pages/customer/CustomerHome';
import { StorePage } from './pages/customer/StorePage';
import { CartPage } from './pages/customer/CartPage';
import { PaymentPage } from './pages/customer/PaymentPage';
import { OrderTracking } from './pages/customer/OrderTracking';
import { RatingPage } from './pages/customer/RatingPage';
import { ParentCarePage } from './pages/customer/ParentCarePage';
import { AddressList } from './pages/customer/AddressList';
import { CustomerOrderHistory } from './pages/customer/CustomerOrderHistory';
import { CustomerProfile } from './pages/customer/CustomerProfile';

// Merchant App
import { MerchantLogin } from './pages/merchant/MerchantLogin';
import { MerchantDashboard } from './pages/merchant/MerchantDashboard';
import { MerchantOrders } from './pages/merchant/MerchantOrders';
import { MerchantInventory } from './pages/merchant/MerchantInventory';
import { PickupQR } from './pages/merchant/PickupQR';
import { MerchantEarnings } from './pages/merchant/MerchantEarnings';

// Rider App
import { RiderLogin } from './pages/rider/RiderLogin';
import { RiderHome } from './pages/rider/RiderHome';
import { RiderPickup } from './pages/rider/RiderPickup';
import { RiderDelivery } from './pages/rider/RiderDelivery';
import { RiderWallet } from './pages/rider/RiderWallet';
import { RiderHistory } from './pages/rider/RiderHistory';

// Admin Dashboard
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminRiders } from './pages/admin/AdminRiders';
import { AdminStores } from './pages/admin/AdminStores';
import { AdminHeatMap } from './pages/admin/AdminHeatMap';
import { CODLedger } from './pages/admin/CODLedger';
import { AdminDisputes } from './pages/admin/AdminDisputes';
import { AdminReports } from './pages/admin/AdminReports';
import { AdminLogin } from './pages/admin/AdminLogin';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: AppSelector
  },
  {
    path: '/demo-guide',
    Component: DemoGuide
  },
  // Customer Routes
  {
    path: '/customer/splash',
    Component: SplashScreen
  },
  {
    path: '/customer/language-select',
    Component: LanguageSelect
  },
  {
    path: '/customer/login',
    Component: CustomerLogin
  },
  {
    path: '/customer/name-setup',
    Component: NameSetup
  },
  {
    path: '/customer/address-setup',
    Component: AddressSetup
  },
  {
    path: '/customer/home',
    Component: CustomerHome
  },
  {
    path: '/customer/store/:storeId',
    Component: StorePage
  },
  {
    path: '/customer/cart',
    Component: CartPage
  },
  {
    path: '/customer/payment',
    Component: PaymentPage
  },
  {
    path: '/customer/order-tracking',
    Component: OrderTracking
  },
  {
    path: '/customer/rating',
    Component: RatingPage
  },
  {
    path: '/customer/parent-care',
    Component: ParentCarePage
  },
  {
    path: '/customer/addresses',
    Component: AddressList
  },
  {
    path: '/customer/address-list',
    Component: AddressList
  },
  {
    path: '/customer/order-history',
    Component: CustomerOrderHistory
  },
  {
    path: '/customer/profile',
    Component: CustomerProfile
  },
  // Merchant Routes
  {
    path: '/merchant/login',
    Component: MerchantLogin
  },
  {
    path: '/merchant/dashboard',
    Component: MerchantDashboard
  },
  {
    path: '/merchant/orders',
    Component: MerchantOrders
  },
  {
    path: '/merchant/inventory',
    Component: MerchantInventory
  },
  {
    path: '/merchant/pickup-qr',
    Component: PickupQR
  },
  {
    path: '/merchant/earnings',
    Component: MerchantEarnings
  },
  // Rider Routes
  {
    path: '/rider/login',
    Component: RiderLogin
  },
  {
    path: '/rider/home',
    Component: RiderHome
  },
  {
    path: '/rider/pickup',
    Component: RiderPickup
  },
  {
    path: '/rider/delivery',
    Component: RiderDelivery
  },
  {
    path: '/rider/wallet',
    Component: RiderWallet
  },
  {
    path: '/rider/history',
    Component: RiderHistory
  },
  // Admin Routes
  {
    path: '/admin/login',
    Component: AdminLogin
  },
  {
    path: '/admin/dashboard',
    Component: AdminDashboard
  },
  {
    path: '/admin/orders',
    Component: AdminOrders
  },
  {
    path: '/admin/riders',
    Component: AdminRiders
  },
  {
    path: '/admin/stores',
    Component: AdminStores
  },
  {
    path: '/admin/heatmap',
    Component: AdminHeatMap
  },
  {
    path: '/admin/cod-ledger',
    Component: CODLedger
  },
  {
    path: '/admin/disputes',
    Component: AdminDisputes
  },
  {
    path: '/admin/reports',
    Component: AdminReports
  }
]);