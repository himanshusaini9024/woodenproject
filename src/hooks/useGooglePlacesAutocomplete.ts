import axios from 'axios';
import { useEffect, useRef, useState } from 'react';

type AutocompleteHook = {
  results: any[];
  loading: boolean;
  handleKeyUp: (event: any) => void;
  handleSelect: (description: string) => void;
  containerRef: React.RefObject<HTMLDivElement>;
};

export const useGooglePlacesAutocomplete = (
  pincode: string,
  onSelect: (description: string) => void
): AutocompleteHook => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleKeyUp = async (event: any) => {
    const query = event.target.value;

    if (!pincode || query.trim().length < 3) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/googleMapApi?pincode=${pincode}&query=${query}`
      );

      const data = response.data;
      setResults(data.predictions || []);
    } catch (error) {
      console.error('Error fetching Google Places data:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setResults([]);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);
  const handleSelect = (description: string) => {
    onSelect(description);
    setResults([]);
  };

  return {
    results,
    loading,
    handleKeyUp,
    handleSelect,
    containerRef,
  };
};
