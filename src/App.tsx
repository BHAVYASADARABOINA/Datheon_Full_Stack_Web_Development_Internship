/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CartProvider } from './context/CartContext';
import { Home } from './pages/Home';

export default function App() {
  return (
    <CartProvider>
      <Home />
    </CartProvider>
  );
}
