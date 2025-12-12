import React, { useState, useRef, useEffect, type KeyboardEvent } from 'react';
import './Dropdown.css';
import { type DropdownProps } from '../types';

const Dropdown: React.FC<DropdownProps> = ({
    options,
    value,
    onChange,
    label,
    placeholder = 'Select an option...'
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const [activeIndex, setActiveIndex] = useState<number>(-1);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const listboxRef = useRef<HTMLUListElement>(null);

    const selectedOption = options.find(opt => opt.value === value);
    const displayedLabel = selectedOption ? selectedOption.label : placeholder;

    // Фокусировка на списке при открытии
    useEffect(() => {
        if (isOpen && listboxRef.current) {
            const selectedIdx = options.findIndex(opt => opt.value === value);
            const indexToFocus = selectedIdx >= 0 ? selectedIdx : 0;
            setSelectedIndex(indexToFocus);
            setActiveIndex(indexToFocus);
            
            setTimeout(() => {
                const optionElements = listboxRef.current?.querySelectorAll('li');
                if (optionElements && optionElements[indexToFocus]) {
                    optionElements[indexToFocus].scrollIntoView({ block: 'nearest' });
                }
            }, 0);
        }
    }, [isOpen, options, value]);

    // Закрытие dropdown при клике снаружи
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Навигация с клавиатуры
    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
        if (!isOpen) {
            if (event.key === ' ' || event.key === 'Enter' || event.key === 'ArrowDown') {
                event.preventDefault();
                setIsOpen(true);
            }
        } else {
            switch (event.key) {
                case 'Escape':
                    event.preventDefault();
                    setIsOpen(false);
                    triggerRef.current?.focus();
                    break;
                    
                case 'ArrowDown':
                    event.preventDefault();
                    const nextIndex = selectedIndex < options.length - 1 ? selectedIndex + 1 : selectedIndex;
                    setSelectedIndex(nextIndex);
                    setActiveIndex(nextIndex);
                    
                    setTimeout(() => {
                        const optionElements = listboxRef.current?.querySelectorAll('li');
                        if (optionElements && optionElements[nextIndex]) {
                            optionElements[nextIndex].scrollIntoView({ block: 'nearest' });
                        }
                    }, 0);
                    break;
                    
                case 'ArrowUp':
                    event.preventDefault();
                    const prevIndex = selectedIndex > 0 ? selectedIndex - 1 : selectedIndex;
                    setSelectedIndex(prevIndex);
                    setActiveIndex(prevIndex);
                    
                    setTimeout(() => {
                        const optionElements = listboxRef.current?.querySelectorAll('li');
                        if (optionElements && optionElements[prevIndex]) {
                            optionElements[prevIndex].scrollIntoView({ block: 'nearest' });
                        }
                    }, 0);
                    break;
                    
                case 'Enter':
                case ' ':
                    event.preventDefault();
                    if (options[selectedIndex]) {
                        onChange(options[selectedIndex].value);
                        setIsOpen(false);
                        triggerRef.current?.focus();
                    }
                    break;
                    
                case 'Tab':
                    setIsOpen(false);
                    break;
                    
                case 'Home':
                    event.preventDefault();
                    setSelectedIndex(0);
                    setActiveIndex(0);
                    break;
                    
                case 'End':
                    event.preventDefault();
                    const lastIndex = options.length - 1;
                    setSelectedIndex(lastIndex);
                    setActiveIndex(lastIndex);
                    break;
            }
        }
    };

    const handleOptionClick = (optionValue: string, index: number) => {
        onChange(optionValue);
        setIsOpen(false);
        setSelectedIndex(index);
        triggerRef.current?.focus();
    };

    const handleTriggerClick = () => {
        setIsOpen(!isOpen);
        if (!isOpen) {
            const selectedIdx = options.findIndex(opt => opt.value === value);
            setSelectedIndex(selectedIdx >= 0 ? selectedIdx : 0);
        }
    };

    const handleOptionKeyDown = (event: React.KeyboardEvent<HTMLLIElement>, optionValue: string, index: number) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleOptionClick(optionValue, index);
        }
    };

    return (
        <div
            className="dropdown-container"
            ref={dropdownRef}
            role="combobox"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-controls="dropdown-listbox"
            aria-label={label}
        >
            <label
                id="dropdown-label"
                className="visually-hidden"
            >
                {label}
            </label>

            <button
                ref={triggerRef}
                className="dropdown-trigger"
                type="button"
                aria-labelledby="dropdown-label"
                aria-describedby="dropdown-selected"
                onClick={handleTriggerClick}
                onKeyDown={handleKeyDown}
                aria-expanded={isOpen}
            >
                <span id="dropdown-selected">
                    {displayedLabel}
                </span>
                <span
                    className={`dropdown-arrow ${isOpen ? 'open' : ''}`}
                    aria-hidden="true"
                >
                    {isOpen ? '▲' : '▼'}
                </span>
            </button>

            {isOpen && (
                <ul
                    ref={listboxRef}
                    id="dropdown-listbox"
                    className="dropdown-listbox"
                    role="listbox"
                    aria-labelledby="dropdown-label"
                    aria-activedescendant={options[selectedIndex] ? `option-${options[selectedIndex].id}` : undefined}
                >
                    {options.map((option, index) => (
                        <li
                            key={option.id}
                            id={`option-${option.id}`}
                            role="option"
                            aria-selected={option.value === value}
                            className={`dropdown-option ${option.value === value ? 'selected' : ''
                                } ${index === activeIndex ? 'focused' : ''
                                }`}
                            onClick={() => handleOptionClick(option.value, index)}
                            onMouseEnter={() => {
                                setActiveIndex(index);
                                setSelectedIndex(index);
                            }}
                            onKeyDown={(e) => handleOptionKeyDown(e, option.value, index)}
                            tabIndex={0}
                        >
                            {option.label}
                            {option.value === value && (
                                <span className="visually-hidden"> (selected)</span>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Dropdown;
