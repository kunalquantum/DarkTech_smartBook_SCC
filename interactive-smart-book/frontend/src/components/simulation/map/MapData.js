export const districtData = [
    { id: 'mumbai', name: 'Mumbai', path: 'M 50 150 L 60 140 L 70 150 L 60 160 Z', agriculture: 'Rice', industry: 'Finance', river: 'Mithi' },
    { id: 'pune', name: 'Pune', path: 'M 80 140 L 100 130 L 110 150 L 90 160 Z', agriculture: 'Sugarcane', industry: 'IT/Auto', river: 'Mula-Mutha' },
    { id: 'nagpur', name: 'Nagpur', path: 'M 250 80 L 280 70 L 290 100 L 260 110 Z', agriculture: 'Oranges', industry: 'Logistics', river: 'Nag' },
    { id: 'nashik', name: 'Nashik', path: 'M 70 100 L 90 90 L 100 110 L 80 120 Z', agriculture: 'Grapes', industry: 'Defense', river: 'Godavari' },
    { id: 'aurangabad', name: 'Aurangabad', path: 'M 120 110 L 150 100 L 160 130 L 130 140 Z', agriculture: 'Cotton', industry: 'Auto', river: 'Kham' },
    // Add more mock districts as needed for visual filler
    { id: 'rest', name: 'Rest of MH', path: 'M 50 50 L 300 50 L 300 200 L 50 200 Z', isBackground: true }
];

export const overlays = {
    agriculture: { color: '#22c55e', label: 'Agriculture' },
    industry: { color: '#64748b', label: 'Industry' },
    rivers: { color: '#3b82f6', label: 'Rivers' },
    none: { color: '#e5e7eb', label: 'Default' }
};
