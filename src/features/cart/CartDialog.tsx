import { Modal } from '@/components/common/Modal';
import { GOLD_BUTTON_CLASS } from '@/components/layout/Header';
import { useCart } from '@/context/CartContext';
import { formatVND } from '@/utils/format';

interface CartDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CartDialog({ open, onClose }: CartDialogProps) {
  const { items, totalAmount, removeItem, clearCart } = useCart();

  return (
    <Modal open={open} title="Giỏ hàng của bạn" onClose={onClose}>
      {items.length === 0 ? (
        <p className="text-sm text-muted">Giỏ hàng của bạn hiện đang trống.</p>
      ) : (
        <div className="space-y-4">
          <ul className="divide-y divide-[#eeeae4]">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-medium text-ink">{product.title}</p>
                  <p className="text-xs text-muted">
                    Số lượng: {quantity} · {formatVND(product.price)} / sp
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-semibold">{formatVND(product.price * quantity)}</span>
                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    className="text-xs text-[#8f281b] underline underline-offset-2"
                  >
                    Xóa
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-[#dedbd5] pt-3 font-semibold">
            <span>Tổng cộng</span>
            <span>{formatVND(totalAmount)}</span>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                alert('Đã sẵn sàng kết nối API Thanh toán / Đặt hàng!');
                clearCart();
                onClose();
              }}
              className={`${GOLD_BUTTON_CLASS} flex-1`}
            >
              Tiến hành đặt hàng
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}