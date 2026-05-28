import CartDrawer from './CartDrawer.jsx';
import SearchModal from './SearchModal.jsx';
import AccountModal from './AccountModal.jsx';
import InfoModal from './InfoModal.jsx';

// Single place that renders all the drawers / modals.
// Each component reads its own open state from the StoreContext.
export default function StoreManager() {
  return (
    <>
      <CartDrawer />
      <SearchModal />
      <AccountModal />
      <InfoModal />
    </>
  );
}
