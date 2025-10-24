import React from 'react';
import { Software } from '../types';
import StarIcon from './icons/StarIcon';
import Button from './Button';

interface SoftwareCardProps {
  software: Software;
  onAddToCart: (software: Software) => void;
  isInCart: boolean;
  onDownloadFree: (software: Software) => void;
  onRemoveFromCart?: (softwareId: number) => void;
}

const SoftwareCard: React.FC<SoftwareCardProps> = ({ software, onAddToCart, isInCart, onDownloadFree }) => {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out flex flex-col">
      <img className="w-full h-48 sm:h-56 object-cover" src={software.image_url} alt={software.name} />
      <div className="p-4 sm:p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start">
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2">{software.name}</h3>
            <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800 flex-shrink-0">{software.category}</span>
        </div>
        <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 h-16 sm:h-20 overflow-hidden">{software.description}</p>
        <div className="flex items-center mb-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <StarIcon
              key={index}
              className={`h-4 w-4 sm:h-5 sm:w-5 ${index < software.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'}`}
            />
          ))}
          <span className="text-gray-600 dark:text-gray-400 ml-2 text-sm">{software.rating.toFixed(1)}</span>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-auto space-y-2 sm:space-y-0">
          {software.price > 0 ? (
            <p className="text-xl sm:text-2xl font-extrabold text-gray-800 dark:text-white">${software.price.toFixed(2)}</p>
          ) : (
            <p className="text-xl sm:text-2xl font-extrabold text-green-600 dark:text-green-400">Free</p>
          )}

          {software.price > 0 ? (
            <Button
              variant="primary"
              onClick={() => onAddToCart(software)}
              disabled={isInCart}
              className="w-full sm:w-auto text-sm px-3 py-2"
            >
              {isInCart ? 'In Cart' : 'Add to Cart'}
            </Button>
          ) : (
             <Button
              variant="success"
              onClick={() => onDownloadFree(software)}
              className="w-full sm:w-auto text-sm px-3 py-2"
            >
              Download
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SoftwareCard;
