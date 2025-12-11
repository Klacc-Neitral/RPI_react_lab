import { CitiesCard } from "../cities-card/cities-card";

type NearPlacesCardListProps = {
    offers: Array<{
        id: string;
        title: string;
        type: string;
        price: number;
        isPremium: boolean;
        rating: number;
        previewImage: string;
    }>;
};

function NearPlacesCardList({ offers }: NearPlacesCardListProps): JSX.Element {
    return (
        <div className="near-places__list places__list">
            {offers.map((offer) => (
                <CitiesCard
                    key={offer.id}
                    id={offer.id}
                    title={offer.title}
                    type={offer.type}
                    price={offer.price}
                    isPremium={offer.isPremium}
                    previewImage={offer.previewImage}
                    rating={offer.rating}
                    classNamePrefix="near-places"
                    imageWidth={260}
                    imageHeight={200}
                />
            ))}
        </div>
    );
}

export { NearPlacesCardList };
