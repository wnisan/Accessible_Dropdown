import { useState } from 'react';
import Dropdown from './Dropdown/Dropdown';
import type { DropdownOption } from './types';
import './App.css';

function App() {
  const options: DropdownOption[] = [
    { id: 1, label: 'Porsche', value: 'porsche' },
    { id: 2, label: 'BMW', value: 'bmw' },
    { id: 3, label: 'Ferrari', value: 'ferrari' },
    { id: 4, label: 'Mercedes', value: 'mercedes' },
    { id: 5, label: 'Tesla', value: 'tesla' },
  ];

  const [selectedValue, setSelectedValue] = useState<string>('');

  const handleChange = (value: string) => {
    console.log('Selected:', value);
    setSelectedValue(value);
  } 

  return (
    <main className="app-main">
      <h1 className="app-title">
        Car Selection
      </h1>

      <Dropdown
        label="Choose a car brand:"                 
        options={options}                       
        value={selectedValue}                    
        onChange={handleChange}                  
        placeholder="Select a car brand..."          
      />

      <div className="selected-info">
        <div className="selected-label">
          Selected:
        </div>
        <div className="selected-value">
          {selectedValue ? selectedValue.toUpperCase() : '—'}
        </div>
      </div>
    </main>
  );
}

export default App;