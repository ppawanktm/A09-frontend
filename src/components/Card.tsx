import { Rating } from '@mui/material';
import InteractiveCard from './InteractiveCard';

interface CardProps {
  venueName: string;
  imgSrc: string;
  rating?: number; 
  onRatingChange?: (venueName: string, rating: number | null) => void;
}

export default function Card({ venueName, imgSrc, rating, onRatingChange }: CardProps) {
  return (
    <InteractiveCard>
      <div className="w-[300px] flex flex-col bg-white rounded-lg overflow-hidden shadow-sm">
        <img src={imgSrc} alt={venueName} className="w-full h-[200px] object-cover" />
        <div className="p-4 flex flex-col items-center">
          <h3 className="font-semibold mb-2">{venueName}</h3>
          
          
          {rating !== undefined && onRatingChange && (
            <div onClick={(e) => e.stopPropagation()}>
              <Rating
                name={venueName}
                data-testid={`${venueName} Rating`}
                value={rating}
                onChange={(e, newValue) => onRatingChange(venueName, newValue)}
              />
            </div>
          )}
        </div>
      </div>
    </InteractiveCard>
  );
}