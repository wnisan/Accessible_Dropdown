export interface DropdownOption {
    id: number;
    label: string;
    value: string;
}

export interface DropdownProps {
    options: DropdownOption[];
    value?: string; // выбранное значение
    onChange: (value: string) => void;
    label: string; //для доступности
    placeholder?: string;
}