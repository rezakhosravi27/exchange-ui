import { useState } from 'react';
import type { CurrencyPriceType } from '../types/currencyPrice.type';

const rootViewModel = () => {
  // #region  state
  const [isEditDialogOpen, setIsEditDialogOpen] = useState<boolean>(false);
  const [isDetailsSheetOpen, setIsDetailsSheetOpen] = useState<boolean>(false);
  const [selectedItem, setSelectedItem] = useState<CurrencyPriceType | null>(
    null,
  );
  // #endregion

  // #region handlers
  const handleSelectedItem = (paypal: CurrencyPriceType) =>
    setSelectedItem(paypal);
  const setDetailsSheetOpen = (open: boolean) => setIsDetailsSheetOpen(open);
  const setEditDialogOpen = (open: boolean) => setIsEditDialogOpen(open);
  // #endregion

  return {
    dialogs: {
      isEditDialogOpen,
      setEditDialogOpen,
    },
    sheets: {
      isDetailsSheetOpen,
      setDetailsSheetOpen,
    },
    handleSelectedItem,
    selectedItem,
  };
};

export default rootViewModel;
