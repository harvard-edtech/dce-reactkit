/**
 * A checkbox button
 * @author Gabe Abrams
 */
import React from 'react';
import Variant from '../types/Variant';
type Props = {
    text: React.ReactNode;
    /**
     * Handler for when this item is toggled
     * @param checked true if the item is now checked
     * @param event the click that toggled it (e.g. to check for modifier keys)
     */
    onChanged: (checked: boolean, event: React.MouseEvent<HTMLButtonElement>) => void;
    ariaLabel: string;
    title?: string;
    checked?: boolean;
    id?: string;
    className?: string;
    noMarginOnRight?: boolean;
    checkedVariant?: Variant;
    uncheckedVariant?: Variant;
    small?: boolean;
    dashed?: boolean;
    useComplexFormatting?: boolean;
    minSizeToShowLabel?: 'sm' | 'md' | 'lg' | 'xl';
};
declare const CheckboxButton: React.FC<Props>;
export default CheckboxButton;
