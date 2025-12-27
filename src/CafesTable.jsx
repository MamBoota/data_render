import React, { useState, useEffect } from 'react';
import FilterCafes from './FilterCafes';

const CafesTable = () => {
  const [cafes, setCafes] = useState([]);
  const [filteredCafes, setFilteredCafes] = useState([]);
  const [selectedSubway, setSelectedSubway] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch cafes data from the server
    fetch('/cafes')
      .then(response => response.json())
      .then(data => {
        setCafes(data.cafes || data);
        setFilteredCafes(data.cafes || data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching cafes:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    // Filter cafes based on selected subway
    if (selectedSubway === 'All') {
      setFilteredCafes(cafes);
    } else {
      const filtered = cafes.filter(cafe => cafe.subwayCode === selectedSubway);
      setFilteredCafes(filtered);
    }
  }, [selectedSubway, cafes]);

  const handleFilterChange = (subway) => {
    setSelectedSubway(subway);
  };

  if (loading) {
    return (
      <div id="container" className="container m-3">
        <div className="cafesTable">Loading...</div>
      </div>
    );
  }

  return (
    <div id="container" className="container m-3">
      <div className="cafesTable">
        <FilterCafes onFilterChange={handleFilterChange} />
        <ul className="cardsList">
          {filteredCafes.map((cafe) => (
            <li key={cafe.id} className="card">
              <img 
                src={cafe.img || 'https://via.placeholder.com/150'} 
                alt="" 
              />
              <h2>{cafe.name}</h2>
              <p>{cafe.desc}</p>
              <p>{cafe.address}</p>
              <p>Subway: {cafe.subwayCode}</p>
              <p>{cafe.workTime}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CafesTable;
