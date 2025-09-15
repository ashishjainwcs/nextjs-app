import React, { useEffect, useState } from 'react';
import './style.css';
import { getProducts } from '@/selectors/product.selector';
import { useSelector } from 'react-redux';
import Image from 'next/image';
import styles from "./../../page.module.css";
import { useRouter } from 'next/navigation';

const SearchBarSuggestions = () => {
  const products = useSelector(getProducts);
  const [inputValue, setInputValue] = useState('');
  const [filteredProducts, setFilteredProducts] = useState([])
  const router = useRouter();

  const handleChange = (event) => {
    const inputValue = event.target.value;
    onSearchChange(event.target.value);
    setInputValue(inputValue);

  };

  const handleSelect = (product) => {
    setInputValue('');
    console.log(product._id);
    onSearchChange('');
    // navigate to product details page 
    router.push(`/product-details/${product._id}`);
  };

    const onSearchChange = (searchTerm) => {

        console.log("typeing ...|" + searchTerm + "|||");

        if (searchTerm === "") {
            console.log("suggestion blank");
            setFilteredProducts([]);

        } else {
            const suggestedProducts = products.filter(product => product.productName.toLowerCase().includes(searchTerm.toLowerCase()));
            console.log('suggestedProducts', suggestedProducts);
            setFilteredProducts(suggestedProducts);

        }
    };

  useEffect(() => {

    console.log("autocoplete component filtered products",filteredProducts);

  }, [filteredProducts])



  return (
    <div className="autocomplete-container">
      <input
        className="autocomplete-input"
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Type to search..."
      />
      <ul className="autocomplete-suggestions">
        {filteredProducts.map((product, index) => (
          <li key={index} className="autocomplete-suggestion" onClick={() => handleSelect(product)}>
            <Image className={styles.logo} width={50} height={50} src={product.productImgSrc} alt="..." priority/> {product.productName}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchBarSuggestions;